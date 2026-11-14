import { ImageResponse } from "next/og";

export const alt = "Ethan Saux — Développeur full-stack, web et mobile";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          alignItems: "flex-start",
          background:
            "#0e0e0d",
          color: "#efeae1",
          display: "flex",
          flexDirection: "column",
          fontFamily: "Arial, sans-serif",
          height: "100%",
          justifyContent: "space-between",
          padding: "72px 84px",
          width: "100%",
        }}
      >
        <div style={{ fontSize: 24, letterSpacing: 4 }}>DÉVELOPPEUR FULL-STACK · WEB & MOBILE</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
          <div style={{ fontSize: 150, fontWeight: 800, letterSpacing: -6, lineHeight: 0.9 }}>
            ETHAN SAUX
          </div>
          <div style={{ background: "#ff5b23", color: "#140b07", fontSize: 26, padding: "14px 22px" }}>
            Songspot · Cinemap · Playfit
          </div>
        </div>
      </div>
    ),
    size,
  );
}
