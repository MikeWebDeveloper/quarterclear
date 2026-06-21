// Per-tool author/contact line. Names the real, accountable person behind the
// tool (Mike, the founder) and links to /about and /methodology so every page
// carrying an answer also carries who stands behind it and how it's sourced.
// Factual only — no invented credentials.

import Link from "next/link";
import { FOUNDER } from "@/lib/site";

export default function AuthorLine() {
  return (
    <p className="author-line">
      Built and maintained by{" "}
      <Link href="/about">
        <strong>{FOUNDER.name}</strong>, founder of QuarterClear
      </Link>
      . Figures are sourced from GOV.UK and date-stamped —{" "}
      <Link href="/methodology">see how we calculate</Link>. Spotted something
      out of date?{" "}
      <a href={`mailto:${FOUNDER.email}`}>Email a correction</a>.
    </p>
  );
}
