import { test } from "node:test";
import assert from "node:assert/strict";
import { buildDeadlinesIcs } from "../lib/ics.ts";

const ics = buildDeadlinesIcs([2026, 2027, 2028], "2026-12-02");

test("ics is a valid calendar envelope with CRLF lines", () => {
  assert.ok(ics.startsWith("BEGIN:VCALENDAR\r\n"));
  assert.ok(ics.endsWith("END:VCALENDAR\r\n"));
  assert.ok(ics.split("\r\n").every((l) => l.length <= 75));
});

test("15 events: 4 updates + 1 final per tax year, dates from the sourced ruleset", () => {
  assert.equal((ics.match(/BEGIN:VEVENT/g) ?? []).length, 15);
  for (const d of ["20260807", "20261107", "20270207", "20270507", "20280131", "20290131", "20300131", "20270807", "20280807"]) {
    assert.ok(ics.includes(`DTSTART;VALUE=DATE:${d}`), d);
  }
});

test("uids are unique and no personal data fields exist", () => {
  const uids = ics.match(/UID:.*/g) ?? [];
  assert.equal(new Set(uids).size, uids.length);
  assert.ok(!/ATTENDEE|ORGANIZER|EMAIL/i.test(ics));
});
