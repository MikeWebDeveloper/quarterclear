import Link from "next/link";
import { ArrowIcon } from "@/components/icons";

/** Home-page pointer to the three tools. No form, no data capture. */
export default function ToolsCta() {
  return (
    <section className="waitlist waitlist-live" aria-labelledby="tools-h">
      <h2 id="tools-h">Add the deadlines to your calendar</h2>
      <p className="muted">
        Download every quarterly update deadline and the final declaration date
        as a calendar file. It is generated in advance, asks for nothing and
        stores nothing.
      </p>
      <a href="/deadlines/ics" className="btn waitlist-cta" download="mtd-deadlines.ics">
        Download .ics calendar
        <ArrowIcon size={16} />
      </a>{" "}
      <Link href="/software" className="btn waitlist-cta">
        Which MTD software?
        <ArrowIcon size={16} />
      </Link>
    </section>
  );
}
