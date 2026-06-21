"use client";

import { useState } from "react";
import { CheckIcon } from "@/components/icons";

/**
 * GDPR-compliant "remind me before my MTD deadlines" capture (SECONDARY
 * monetization layer — the flywheel). Minimal backend: POSTs to /api/reminder,
 * which appends the consented signup to a simple store and notifies Mike.
 *
 * GDPR posture (consented store-and-notify — fine to ship per the plan):
 * - explicit, unticked consent checkbox (no pre-consent, no soft opt-in)
 * - a one-line privacy note stating what we do and don't do
 * - submit blocked until both a valid email AND consent are present
 * Turning this into an at-scale email programme remains Mike's call.
 */
type Status = "idle" | "submitting" | "done" | "error";

export default function DeadlineReminder() {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const canSubmit = emailOk && consent && status !== "submitting";

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSubmit) return;
    setStatus("submitting");
    setError("");
    try {
      const res = await fetch("/api/reminder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), consent: true }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus("done");
    } catch {
      setStatus("error");
      setError("Something went wrong — please try again in a moment.");
    }
  }

  if (status === "done") {
    return (
      <section className="reminder reminder-done" aria-labelledby="reminder-h">
        <span className="reminder-tick" aria-hidden="true">
          <CheckIcon size={20} />
        </span>
        <div>
          <h3 id="reminder-h" className="mini-h reminder-h">
            You're on the list
          </h3>
          <p className="muted">
            We'll only email you about your MTD deadlines, and you can
            unsubscribe at any time. No spam, no sharing your address.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="reminder" aria-labelledby="reminder-h">
      <h3 id="reminder-h" className="mini-h reminder-h">
        Want a reminder before each deadline?
      </h3>
      <p className="muted reminder-sub">
        MTD quarterly deadlines are easy to miss. Leave your email and we'll
        nudge you before each one — that's all we use it for.
      </p>

      <form className="reminder-form" onSubmit={onSubmit} noValidate>
        <div className="reminder-row">
          <label className="sr-only" htmlFor="reminder-email">
            Your email address
          </label>
          <input
            id="reminder-email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-describedby="reminder-privacy"
          />
          <button type="submit" className="btn" disabled={!canSubmit}>
            {status === "submitting" ? "Sending…" : "Remind me"}
          </button>
        </div>

        <label className="reminder-consent">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
          />
          <span>
            I agree to QuarterClear storing my email to send me MTD deadline
            reminders. I can unsubscribe at any time.
          </span>
        </label>

        <p id="reminder-privacy" className="muted small reminder-privacy">
          We store your email only to send these reminders, never sell or share
          it, and you can unsubscribe in one click. {" "}
          <a href="/about">More about us</a>.
        </p>

        {status === "error" && (
          <p className="calc-warn reminder-err" role="alert">
            {error}
          </p>
        )}
      </form>
    </section>
  );
}
