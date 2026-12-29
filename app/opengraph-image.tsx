import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { JOY_RAYS_PATH, JOY_RING_PATH } from "@/components/mark";
import { homePage } from "@/lib/home/editorial";
import { ImageResponse } from "next/og";

export const alt = "Kristen Aing | Revenue & GTM Leader · Hands-on Operator";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const portrait = `data:image/png;base64,${await readFile(
  join(process.cwd(), "public/brand/avatar/illustrated-portrait.png"),
  "base64",
)}`;

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        backgroundColor: "#f3efe6",
        color: "#232936",
      }}
    >
      <div
        style={{
          display: "flex",
          flex: 1,
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 48px 72px 72px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
            <path d={JOY_RING_PATH} stroke="#8a6040" strokeWidth="1.8" strokeLinecap="round" />
            <path d={JOY_RAYS_PATH} stroke="#8a6040" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="15.6" cy="9.1" r="1.75" fill="#8a6040" />
          </svg>
          <div style={{ fontSize: 40 }}>Kristen Aing</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 60, lineHeight: 1.1, letterSpacing: "-0.03em" }}>
            <div>{homePage.headline}</div>
            <div style={{ color: "#8a6040" }}>{homePage.headlineAccent}</div>
          </div>
          <div style={{ fontSize: 28, lineHeight: 1.4, color: "#5f6472" }}>
            {homePage.eyebrow}
          </div>
        </div>
      </div>
      {/* The crop keeps the arch and the face, and leaves out the portrait's background shapes. */}
      <div style={{ display: "flex", position: "relative", width: 404, height: 630, overflow: "hidden" }}>
        <img src={portrait} alt="" width={660} height={820} style={{ position: "absolute", left: -256, top: -76 }} />
      </div>
    </div>,
    size,
  );
}
