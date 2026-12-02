import Link from "next/link";
import { InfoIcon } from "@/components/icons";
import VerifiedNote from "@/components/VerifiedNote";
import AuthorLine from "@/components/AuthorLine";

/** Shared frame for the guide/tool pages: crumbs, hero, not-advice notice. */
export function PageHead({
  crumb,
  kicker,
  title,
  lead,
}: {
  crumb: string;
  kicker: string;
  title: string;
  lead: string;
}) {
  return (
    <>
      <p className="crumbs">
        <Link href="/">Home</Link> <span aria-hidden="true">›</span> {crumb}
      </p>
      <section className="hero">
        <span className="kicker">{kicker}</span>
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
      </section>
      <div className="notice">
        <InfoIcon />
        <span>
          General information, <strong>not tax advice</strong>. Rules can
          change; confirm on GOV.UK or with a qualified adviser. We do not know
          your full circumstances.
        </span>
      </div>
    </>
  );
}

export function PageFoot({ sources }: { sources: Array<[string, string]> }) {
  return (
    <>
      <VerifiedNote />
      <AuthorLine />
      <p className="source">
        Sources:{" "}
        {sources.map(([label, href], i) => (
          <span key={href}>
            {i > 0 && ", "}
            <a href={href} rel="nofollow noopener">
              {label}
            </a>
          </span>
        ))}
        .
      </p>
    </>
  );
}
