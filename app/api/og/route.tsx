import { ImageResponse } from "next/og";

/* ==============================================================
 * Dynamic OG Image Generator — /api/og
 *
 * PRD FR-06.2: Server-generated OG images with page title, name, brand.
 * Generates a 1200×630 PNG for social sharing previews.
 *
 * Used as the og:image URL in the root layout metadata.
 * ============================================================== */

export const runtime = "edge";

export async function GET() {
  const notoSans = await fetch(
    new URL("https://fonts.googleapis.com/css2?family=Inter:wght@400;700&display=swap", import.meta.url)
  ).then((res) => res.arrayBuffer());

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          background: "linear-gradient(135deg, #0F1117 0%, #1E293B 100%)",
          padding: "80px 100px",
        }}
      >
        {/* Top label */}
        <div
          style={{
            fontFamily: "'Inter'",
            fontSize: 28,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#60A5FA",
            marginBottom: 20,
          }}
        >
          Veeriaperumal K · Backend Engineer
        </div>

        {/* Title */}
        <div
          style={{
            fontFamily: "'Inter'",
            fontSize: 64,
            fontWeight: 700,
            color: "#F9FAFB",
            lineHeight: 1.1,
            marginBottom: 24,
          }}
        >
          Systems I Built
        </div>
        <div
          style={{
            fontFamily: "'Inter'",
            fontSize: 64,
            fontWeight: 400,
            fontStyle: "italic",
            color: "#93C5FD",
            lineHeight: 1.1,
            marginBottom: 40,
          }}
        >
          That Are Live Today.
        </div>

        {/* Stats row */}
        <div
          style={{
            display: "flex",
            gap: 48,
            marginTop: 16,
            paddingTop: 32,
            borderTop: "1px solid #1F2937",
          }}
        >
          {[
            ["300", "Bookings / Day"],
            ["3,000", "Active Users"],
            ["3", "Production Backends"],
          ].map(([val, label]) => (
            <div key={label} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span
                style={{
                  fontFamily: "'Inter'",
                  fontSize: 40,
                  fontWeight: 600,
                  color: "#F9FAFB",
                  lineHeight: 1,
                }}
              >
                {val}
              </span>
              <span
                style={{
                  fontFamily: "'Inter'",
                  fontSize: 14,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "#6B7280",
                }}
              >
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        {
          name: "Inter",
          data: notoSans,
          weight: 400,
          style: "normal",
        },
      ],
    }
  );
}
