import { ImageResponse } from "next/og";

export const alt = "Junior Samuel Koudji · Développeur full-stack";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#ece6da",
          color: "#0f0e0c",
          padding: 64,
          position: "relative",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, letterSpacing: 2 }}>
          <span>PORTFOLIO · 2026</span>
          <span style={{ color: "#d2231b" }}>PARIS · LOMÉ</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", lineHeight: 0.82, fontWeight: 900 }}>
          <span style={{ fontSize: 190, letterSpacing: -6 }}>SAMUEL</span>
          <span style={{ fontSize: 190, letterSpacing: -6, color: "#d2231b" }}>KOUDJI</span>
        </div>
        <div style={{ display: "flex", fontSize: 30 }}>Développeur full-stack · produits, boutiques, outils métier</div>
      </div>
    ),
    size,
  );
}
