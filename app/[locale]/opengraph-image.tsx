import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isEs = locale === "es";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #141822 0%, #1c2740 55%, #241823 100%)",
          color: "#fafafa",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 26,
            letterSpacing: 8,
            opacity: 0.7,
            marginBottom: 16,
          }}
        >
          {isEs ? "FESTIVAL DE SALSA CUBANA" : "CUBAN SALSA FESTIVAL"}
        </div>
        <div style={{ display: "flex", fontSize: 104, fontWeight: 800, letterSpacing: 4 }}>
          TIMBA FLOW
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 34,
            fontWeight: 600,
            color: "#e2503f",
            letterSpacing: 8,
            marginTop: 6,
          }}
        >
          CUBAN FESTIVAL
        </div>
        <div style={{ display: "flex", gap: 24, marginTop: 52 }}>
          <div
            style={{
              display: "flex",
              padding: "14px 28px",
              border: "2px solid rgba(255,255,255,0.4)",
              borderRadius: 100,
              fontSize: 24,
            }}
          >
            DEC 4-7, 2026
          </div>
          <div
            style={{
              display: "flex",
              padding: "14px 28px",
              border: "2px solid rgba(255,255,255,0.4)",
              borderRadius: 100,
              fontSize: 24,
            }}
          >
            PLAYA DEL CARMEN, MEXICO
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
