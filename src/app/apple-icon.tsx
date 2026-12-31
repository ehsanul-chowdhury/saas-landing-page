import { ImageResponse } from "next/og";
import { site } from "@/config/site";
import { markPaths } from "@/components/ui/mark";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Home-screen icon for iPhone and iPad. */
export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        background: site.brandColor,
      }}
    >
      <svg width="112" height="112" viewBox="0 0 24 24" fill="#fff">
        {markPaths.map((d) => (
          <path key={d} d={d} />
        ))}
      </svg>
    </div>,
    size,
  );
}
