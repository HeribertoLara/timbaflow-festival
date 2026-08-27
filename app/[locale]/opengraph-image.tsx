import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// next/og's renderer (Satori) needs filesystem access to read the local photo
// and doesn't support oklch() — this route intentionally uses plain hex/rgba
// colors instead of the site's usual oklch tokens.
export const runtime = "nodejs";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isEs = locale === "es";

  const photo = await readFile(join(process.cwd(), "public/uploads/bg-escoge-tu-pase.jpg"));
  const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          fontFamily: "sans-serif",
        }}
      >
        <img
          src={photoSrc}
          width={1200}
          height={630}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            background:
              "linear-gradient(180deg, rgba(20,24,34,0.55) 0%, rgba(20,24,34,0.35) 40%, rgba(20,24,34,0.8) 100%)",
            color: "#fafafa",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 26,
              letterSpacing: 8,
              opacity: 0.85,
              marginBottom: 16,
            }}
          >
            {isEs ? "FESTIVAL DE SALSA CUBANA" : "CUBAN SALSA FESTIVAL"}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 104,
              fontWeight: 800,
              letterSpacing: 4,
              textShadow: "0 4px 24px rgba(0,0,0,0.45)",
            }}
          >
            TIMBA FLOW
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 34,
              fontWeight: 600,
              color: "#ff6a52",
              letterSpacing: 8,
              marginTop: 6,
              textShadow: "0 4px 24px rgba(0,0,0,0.45)",
            }}
          >
            CUBAN FESTIVAL
          </div>
          <div style={{ display: "flex", gap: 24, marginTop: 52 }}>
            <div
              style={{
                display: "flex",
                padding: "14px 28px",
                border: "2px solid rgba(255,255,255,0.5)",
                borderRadius: 100,
                fontSize: 24,
                background: "rgba(20,24,34,0.35)",
              }}
            >
              DEC 4-7, 2026
            </div>
            <div
              style={{
                display: "flex",
                padding: "14px 28px",
                border: "2px solid rgba(255,255,255,0.5)",
                borderRadius: 100,
                fontSize: 24,
                background: "rgba(20,24,34,0.35)",
              }}
            >
              PLAYA DEL CARMEN, MEXICO
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
