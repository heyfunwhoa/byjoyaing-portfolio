import { ImageResponse } from "next/og";
import { JOY_RAYS_PATH, JOY_RING_PATH } from "@/components/mark";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

/** Favicon: the joy. sun in antique bronze on warm ivory (see docs/brand/brand-guidelines.md). */
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#f3efe6",
        }}
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
          <path d={JOY_RING_PATH} stroke="#8a6040" strokeWidth="2" strokeLinecap="round" />
          <path d={JOY_RAYS_PATH} stroke="#8a6040" strokeWidth="2" strokeLinecap="round" />
          <circle cx="15.6" cy="9.1" r="1.9" fill="#8a6040" />
        </svg>
      </div>
    ),
    size,
  );
}
