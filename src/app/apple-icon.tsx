import { ImageResponse } from "next/og";

import { brandColors, withAlpha } from "@/config/brand-colors";
import { brandMark } from "@/config/brand-mark";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// Full-bleed square: iOS rounds the corners itself
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: brandColors.background,
          backgroundImage: `radial-gradient(circle at 50% 40%, ${withAlpha(brandColors.primary, 0.22)}, transparent 70%)`,
        }}
      >
        <svg width="132" height="132" viewBox={brandMark.viewBox} fill="none">
          <path
            d={brandMark.path}
            stroke={brandColors.primary}
            strokeWidth={brandMark.strokeWidth}
            strokeLinejoin="round"
          />
        </svg>
      </div>
    ),
    size,
  );
}
