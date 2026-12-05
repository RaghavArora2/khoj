import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Artha — ecommerce search that understands what shoppers mean";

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
          background: "#0a0a0a",
          color: "#f5f5f0",
          padding: "72px 80px",
        }}
      >
        <div style={{ display: "flex", color: "#e85d04", fontSize: 22, letterSpacing: 6 }}>ARTHA</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 64, lineHeight: 1.05, maxWidth: 960 }}>
            They know the job. Your catalog knows the SKU.
          </div>
          <div style={{ fontSize: 26, color: "#a3a39a", maxWidth: 820 }}>
            Query understanding for ecommerce search — vernacular, purpose language, vocabulary gap.
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
