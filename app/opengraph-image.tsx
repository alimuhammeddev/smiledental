import { ImageResponse } from "next/og";

export const alt = "Smile on the Square: bespoke dentures and first-class dentistry in Shipley since 1995";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          background: "#1f3a32",
          color: "#f7f3ec",
          padding: "72px 80px",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 22, letterSpacing: 6, textTransform: "uppercase", color: "#ead9b6" }}>
          Shipley · West Yorkshire · Since 1995
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 92, lineHeight: 1.02 }}>Confident smiles,</div>
          <div style={{ fontSize: 92, lineHeight: 1.02, fontStyle: "italic", color: "#c9ab72" }}>crafted with personal care.</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", fontSize: 30 }}>
          <div style={{ display: "flex" }}>Smile on the Square</div>
          <div style={{ display: "flex", fontSize: 22, color: "#ead9b6" }}>Dentures · Implants · Cosmetic · General</div>
        </div>
      </div>
    ),
    size,
  );
}
