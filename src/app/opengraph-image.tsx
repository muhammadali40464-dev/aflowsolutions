import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "A Flow Solutions — App Development That Ships";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          width: "100%",
          height: "100%",
          background:
            "linear-gradient(135deg, #00084D 0%, #1D63ED 55%, #0DB7ED 100%)",
          padding: 80,
          fontFamily: "system-ui, sans-serif",
          color: "white",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -120,
            right: -120,
            width: 480,
            height: 480,
            borderRadius: 9999,
            background:
              "radial-gradient(circle, rgba(255,255,255,0.18), transparent 60%)",
          }}
        />
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: -0.5,
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              background: "white",
              color: "#1D63ED",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 30,
              fontWeight: 900,
            }}
          >
            A
          </div>
          A Flow Solutions
        </div>

        <div style={{ marginTop: "auto", display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 88,
              fontWeight: 800,
              lineHeight: 1.04,
              letterSpacing: -2.5,
              maxWidth: 980,
            }}
          >
            App development that ships — and scales.
          </div>
          <div
            style={{
              marginTop: 28,
              fontSize: 28,
              opacity: 0.85,
              maxWidth: 880,
              lineHeight: 1.4,
            }}
          >
            Senior-only studio building iOS, Android, and web products for ambitious teams.
          </div>
          <div
            style={{
              marginTop: 40,
              display: "flex",
              alignItems: "center",
              gap: 24,
              fontSize: 22,
              opacity: 0.9,
            }}
          >
            <span>50+ apps shipped</span>
            <span style={{ opacity: 0.4 }}>·</span>
            <span>5.0 on Clutch</span>
            <span style={{ opacity: 0.4 }}>·</span>
            <span>98% on-time delivery</span>
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
