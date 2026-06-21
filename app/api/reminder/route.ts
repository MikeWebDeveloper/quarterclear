import { NextResponse } from "next/server";
import { appendFile, mkdir } from "node:fs/promises";
import { join } from "node:path";

/**
 * Minimal "deadline reminder" capture endpoint (SECONDARY monetization layer).
 *
 * Deliberately minimal per the plan:
 *  1. Validate { email, consent } — reject without explicit consent.
 *  2. Append the consented signup to a simple append-only JSON-lines store.
 *  3. Notify Mike via the parkmath Resend account (noreply@ → info@).
 *
 * This is a consented store-and-notify (fine to ship). Scaling this into an
 * at-scale email collection / sending programme is Mike's GDPR call.
 *
 * Resilience: the notify step is best-effort — if Resend is misconfigured the
 * signup is still recorded and the user still gets a success response. The
 * route never crashes the request on a notify failure.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const RESEND_FROM = "noreply@parkmath.co.uk";
const RESEND_TO = "info@parkmath.co.uk";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Body = { email?: unknown; consent?: unknown };

export async function POST(req: Request) {
  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return NextResponse.json({ error: "Invalid JSON." }, { status: 400 });
  }

  const email = typeof body.email === "string" ? body.email.trim() : "";
  const consent = body.consent === true;

  if (!EMAIL_RE.test(email) || email.length > 254) {
    return NextResponse.json({ error: "Invalid email." }, { status: 400 });
  }
  if (!consent) {
    return NextResponse.json({ error: "Consent required." }, { status: 400 });
  }

  const record = {
    email,
    consent: true,
    at: new Date().toISOString(),
    source: "check-results",
  };

  // 1) Append to a simple JSON-lines store. On read-only/serverless FS this can
  //    fail — we fall back to a log line so the signup is never silently lost.
  let stored = false;
  try {
    const dir = process.env.REMINDER_STORE_DIR || join(process.cwd(), ".data");
    await mkdir(dir, { recursive: true });
    await appendFile(join(dir, "reminders.jsonl"), JSON.stringify(record) + "\n", "utf8");
    stored = true;
  } catch {
    // Serverless filesystems are often read-only; the notify below is the
    // durable record in that case.
    console.log("[reminder] store-fallback", JSON.stringify(record));
  }

  // 2) Notify Mike via Resend (best-effort).
  await notifyMike(record, stored).catch((err) => {
    console.error("[reminder] notify failed:", err?.message || err);
  });

  return NextResponse.json({ ok: true });
}

async function notifyMike(
  record: { email: string; at: string; source: string },
  stored: boolean,
): Promise<void> {
  const token = process.env.RESEND_API_KEY;
  if (!token) {
    // No token in this environment — skip quietly; the signup is still stored.
    console.log("[reminder] RESEND_API_KEY unset; skipping email notify");
    return;
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: `QuarterClear <${RESEND_FROM}>`,
      to: [RESEND_TO],
      subject: `QuarterClear: new deadline-reminder signup (${record.email})`,
      text:
        `New MTD deadline-reminder signup on QuarterClear.\n\n` +
        `Email:   ${record.email}\n` +
        `Consent: yes (explicit checkbox)\n` +
        `When:    ${record.at}\n` +
        `Source:  ${record.source}\n` +
        `Stored:  ${stored ? "appended to reminders.jsonl" : "log fallback (FS read-only)"}\n`,
    }),
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(`Resend ${res.status}: ${detail.slice(0, 200)}`);
  }
}
