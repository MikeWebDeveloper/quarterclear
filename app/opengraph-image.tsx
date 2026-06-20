import { ImageResponse } from "next/og";
import { SITE } from "@/lib/site";

// Dynamic default social card. Brand mark (the quarters glyph from the header)
// + the plain question the tool answers, plus the same honesty line shown on
// every page: this is general info, not affiliated with HMRC. No official
// status implied, no fabricated claims (CLAUDE.md §1, §4).
// No runtime override: prerendered statically at build time (CLAUDE.md §6 —
// fully static, no runtime third-party/server work).
export const alt =
  "QuarterClear — MTD for Income Tax: am I in scope, and what are my deadlines? General information, not tax advice. Not affiliated with HMRC.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The brand quarters mark, scaled up for the card.
function BrandMark() {
  return (
    <svg width="132" height="132" viewBox="0 0 32 32" fill="none">
      <circle cx="16" cy="16" r="14" fill="#eef3f9" />
      <path d="M16 16 L16 2 A14 14 0 0 1 30 16 Z" fill="#0f7d74" />
      <circle cx="16" cy="16" r="14" stroke="#1f3a5f" strokeWidth="2" fill="none" />
      <path d="M16 2 V30 M2 16 H30" stroke="#1f3a5f" strokeWidth="1.5" />
      <circle cx="16" cy="16" r="3" fill="#fbfcfd" stroke="#1f3a5f" strokeWidth="1.5" />
    </svg>
  );
}

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#fbfcfd",
          padding: "72px 80px",
          fontFamily: "sans-serif",
          color: "#1f3a5f",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          <BrandMark />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1 }}>
              {SITE.name}
            </div>
            <div style={{ fontSize: 30, color: "#0f7d74", marginTop: 10 }}>
              {SITE.tagline}
            </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 52,
            fontWeight: 600,
            lineHeight: 1.2,
            maxWidth: 1000,
          }}
        >
          MTD for Income Tax — am I in scope? + key deadlines
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 26,
            color: "#52617a",
            lineHeight: 1.3,
          }}
        >
          Free, sourced to GOV.UK. General information, not tax advice — not
          affiliated with HMRC.
        </div>
      </div>
    ),
    size,
  );
}
