import { ImageResponse } from "next/og";

export const alt = "Mayank Verma | Full Stack, Gen AI & DevOps Engineer";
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
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#09090b",
          color: "#fafafa",
          padding: "72px",
          fontFamily: "sans-serif",
          borderBottom: "8px solid #00FF87",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span
            style={{
              fontSize: "24px",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#00FF87",
            }}
          >
            mayankv.me
          </span>
          <span
            style={{
              fontSize: "20px",
              color: "#a1a1aa",
              border: "1px solid #27272a",
              padding: "8px 18px",
              borderRadius: "999px",
            }}
          >
            IIIT Kottayam · CS Undergrad
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "84px",
              fontWeight: 700,
              letterSpacing: "-0.04em",
              lineHeight: 1.02,
            }}
          >
            Mayank Verma.
          </div>
          <div
            style={{
              fontSize: "38px",
              color: "#a1a1aa",
              lineHeight: 1.3,
              maxWidth: "920px",
            }}
          >
            Full Stack, Gen AI &amp; DevOps Engineer — building scalable web apps,
            RAG systems, and cloud infrastructure.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "24px",
            fontSize: "22px",
            color: "#d4d4d8",
          }}
        >
          <span>Next.js</span>
          <span style={{ color: "#00FF87" }}>/</span>
          <span>FastAPI</span>
          <span style={{ color: "#00FF87" }}>/</span>
          <span>Generative AI</span>
          <span style={{ color: "#00FF87" }}>/</span>
          <span>Docker &amp; Terraform</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
