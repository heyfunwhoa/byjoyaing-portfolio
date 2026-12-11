import { homePage } from "@/lib/home/editorial";
import { ImageResponse } from "next/og";

export const alt = "Kristen Aing | Revenue & GTM Leader · Hands-on Operator";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        backgroundColor: "#f3efe6",
        color: "#232936",
        padding: "72px",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
          fontSize: 22,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: "#8a6040",
        }}
      >
        <div
          style={{
            width: 14,
            height: 14,
            border: "1.5px solid #8a6040",
          }}
        />
        {homePage.eyebrow}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div style={{ fontSize: 56, lineHeight: 1.1, maxWidth: 980 }}>
          {`${homePage.headline} ${homePage.headlineAccent}`}
        </div>
        <div style={{ fontSize: 28, color: "#5f6472" }}>Kristen Aing</div>
      </div>
    </div>,
    size,
  );
}
