import Link from "next/link";
import { ArrowIcon } from "@/components/icons";

/**
 * Home-page nudge toward the checker, where the live "deadline reminder"
 * capture now lives (on the /check results screen). The reminder form is gated
 * behind a real result — the highest-intent moment — so this CTA routes there
 * rather than duplicating the form on the landing page.
 */
export default function WaitlistCta() {
  return (
    <section className="waitlist waitlist-live" aria-labelledby="waitlist-h">
      <h2 id="waitlist-h">Want deadline reminders?</h2>
      <p className="muted">
        Check your dates first — then, on your results, you can leave your email
        and we'll remind you before each quarterly MTD deadline. We only use it
        for those reminders, and you can unsubscribe any time.
      </p>
      <Link href="/check" className="btn waitlist-cta">
        Check my dates
        <ArrowIcon size={16} />
      </Link>
    </section>
  );
}
