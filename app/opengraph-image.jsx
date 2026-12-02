import { ImageResponse } from "next/og";

// Link-preview card (LinkedIn, Slack, X, …) for every route.
export const alt = "Monisha Chaurasia — Software Engineer";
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
          padding: "80px",
          background: "#0b0b0b",
          color: "#f1efe8",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: "#a3a3a0" }}>
          Portfolio
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: -2 }}>
            Monisha Chaurasia
          </div>
          <div style={{ fontSize: 44, color: "#d8d0b8", marginTop: 16 }}>
            Software Engineer · React · Next.js · TypeScript
          </div>
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 28,
            color: "#a3a3a0",
            borderTop: "2px solid #2a2a28",
            paddingTop: 28,
          }}
        >
          Scalable, accessible, production-ready web applications
        </div>
      </div>
    ),
    size,
  );
}
