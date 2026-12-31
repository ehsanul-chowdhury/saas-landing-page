import { ImageResponse } from "next/og";
import { site } from "@/config/site";
import { markPaths } from "@/components/ui/mark";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${site.name}: ${site.tagline}`;

/** Share image for links on social sites and chat apps. Text comes from `src/config/site.ts`. */
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        padding: 72,
        background: site.brandColor,
        color: "#fff",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 40 }}>
        <svg width="44" height="44" viewBox="0 0 24 24" fill="#fff">
          {markPaths.map((d) => (
            <path key={d} d={d} />
          ))}
        </svg>
        {site.name}
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 92,
          letterSpacing: -2,
          lineHeight: 1.02,
          maxWidth: 900,
        }}
      >
        {site.headline}
      </div>
    </div>,
    size,
  );
}
