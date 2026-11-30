import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#09090b",
          color: "#fafafa",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid #27272a",
            paddingBottom: "28px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "9999px",
                backgroundColor: "#06C755",
              }}
            />
            <span style={{ fontSize: "22px", color: "#a1a1aa", letterSpacing: "-0.01em" }}>
              Online 1-on-1 English Coaching · Taiwan (GMT+8)
            </span>
          </div>
          <span style={{ fontSize: "20px", color: "#71717a" }}>Google Meet · 50 min</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "76px",
              fontWeight: 600,
              letterSpacing: "-0.04em",
              lineHeight: 1.02,
              color: "#fafafa",
            }}
          >
            Stanley Chen
          </div>
          <div
            style={{
              fontSize: "30px",
              color: "#a1a1aa",
              letterSpacing: "-0.01em",
              lineHeight: 1.35,
            }}
          >
            Structured, personalized English tutoring for professionals, exam prep, adults &amp; teens.
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          {["TOEIC 990", "IELTS 8.0", "GEPT Advanced", "Free 25-Min Trial"].map((badge) => (
            <div
              key={badge}
              style={{
                display: "flex",
                alignItems: "center",
                padding: "12px 22px",
                borderRadius: "9999px",
                backgroundColor: "#18181b",
                border: "1px solid #27272a",
                color: "#e4e4e7",
                fontSize: "20px",
                fontWeight: 500,
              }}
            >
              {badge}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
