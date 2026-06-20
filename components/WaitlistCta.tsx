"use client";

/**
 * NON-submitting waitlist placeholder. There is deliberately NO backend and we
 * collect NO email addresses yet (owner-gated). The input is disabled and the
 * button explains the status honestly rather than pretending to sign you up.
 */
export default function WaitlistCta() {
  return (
    <section className="waitlist" aria-labelledby="waitlist-h">
      <h2 id="waitlist-h">Want deadline reminders?</h2>
      <p className="muted">
        We are building optional email reminders before each quarterly deadline.
        The waitlist is not open yet — this form is a placeholder and does not
        collect or send anything.
      </p>
      <form
        className="waitlist-form"
        onSubmit={(e) => e.preventDefault()}
        aria-label="Waitlist (not active)"
      >
        <input
          type="email"
          placeholder="you@example.com"
          disabled
          aria-disabled="true"
        />
        <button type="submit" disabled aria-disabled="true">
          Coming soon
        </button>
      </form>
      <p className="muted small">
        No data is stored. We will only add a real sign-up once it is built and
        reviewed.
      </p>
    </section>
  );
}
