import { TICKET_URL } from "@/lib/data";

const TITLE_TOP = "TIMBA FLOW".split("");
const TITLE_BOTTOM = "CUBAN FESTIVAL".split("");

function TitlePath({
  id,
  letters,
  startDelay,
  letterGap,
  fontSize,
  letterSpacing,
  fill,
}: {
  id: string;
  letters: string[];
  startDelay: number;
  letterGap: number;
  fontSize: number;
  letterSpacing: number;
  fill: string;
}) {
  return (
    <text
      style={{
        fontFamily: "var(--font-title)",
        fontWeight: 700,
        fontSize,
        letterSpacing,
        fill,
      }}
    >
      <textPath href={`#${id}`} startOffset="50%" textAnchor="middle">
        {letters.map((letter, i) => (
          <tspan
            key={i}
            style={{
              opacity: 0,
              animation: `tf-letter ${letter === " " ? 0 : 0.7}s ease ${
                startDelay + i * letterGap
              }s both`,
            }}
          >
            {letter}
          </tspan>
        ))}
      </textPath>
    </text>
  );
}

export default function Hero() {
  return (
    <section
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "120px 20px 80px",
        overflow: "hidden",
      }}
    >
      <video
        src="/uploads/download.mp4"
        autoPlay
        muted
        loop
        playsInline
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          background:
            "linear-gradient(180deg, oklch(20% 0.08 240 / 0.35) 0%, oklch(15% 0.05 250 / 0.25) 40%, oklch(15% 0.03 250 / 0.55) 70%, oklch(15% 0.03 250 / 0.95) 100%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: -120,
          left: -100,
          width: 420,
          height: 420,
          borderRadius: "50%",
          background: "oklch(70% 0.13 220 / 0.35)",
          filter: "blur(80px)",
          zIndex: 1,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -140,
          right: -120,
          width: 480,
          height: 480,
          borderRadius: "50%",
          background: "oklch(52% 0.19 25 / 0.3)",
          filter: "blur(90px)",
          zIndex: 1,
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 2,
          width: "clamp(320px,50vw,520px)",
          height: "clamp(320px,50vw,520px)",
        }}
      >
        <svg
          viewBox="0 0 300 300"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
        >
          <defs>
            <path id="tf-ring-top" d="M 40,150 A 110,110 0 0 1 260,150" />
            <path id="tf-ring-bottom" d="M 40,150 A 110,110 0 0 0 260,150" />
          </defs>
          <TitlePath
            id="tf-ring-top"
            letters={TITLE_TOP}
            startDelay={0.05}
            letterGap={0.06}
            fontSize={22}
            letterSpacing={8}
            fill="oklch(98% 0.005 90)"
          />
          <TitlePath
            id="tf-ring-bottom"
            letters={TITLE_BOTTOM}
            startDelay={0.7}
            letterGap={0.04}
            fontSize={13}
            letterSpacing={6}
            fill="oklch(75% 0.17 25)"
          />
        </svg>
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%,-50%)",
            width: "56%",
            aspectRatio: "1",
            borderRadius: "50%",
            border: "1.5px solid oklch(98% 0.005 90 / 0.5)",
            animation: "tf-ripple 2.6s ease-out 1.1s infinite",
          }}
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/uploads/logo-timba-sin-letras.png"
          alt="Timba Flow"
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%,-50%)",
            height: "56%",
            width: "auto",
            filter: "drop-shadow(0 4px 24px oklch(0% 0 0 / 0.45))",
            opacity: 0,
            animation: "tf-tide 1.4s cubic-bezier(0.22,0.61,0.36,1) 0.15s both",
          }}
        />
      </div>

      <p
        style={{
          position: "relative",
          zIndex: 2,
          maxWidth: 560,
          margin: "32px auto 0",
          fontSize: "clamp(16px,2vw,20px)",
          lineHeight: 1.5,
          color: "oklch(92% 0.01 90)",
          fontWeight: 500,
          animation: "tf-in 1s cubic-bezier(0.16,1,0.3,1) 0.3s both",
        }}
      >
        ¡La isla llega a Playa! Cuatro días de timba, son y salsa cubana frente al mar.
        <br />
        <span style={{ opacity: 0.75, fontSize: "0.85em" }}>
          Four days of Cuban timba, son &amp; salsa, right on the beach.
        </span>
      </p>

      <div
        style={{
          position: "relative",
          zIndex: 2,
          marginTop: 40,
          display: "flex",
          gap: 16,
          flexWrap: "wrap",
          justifyContent: "center",
          fontWeight: 700,
          letterSpacing: 1,
          animation: "tf-in 1s cubic-bezier(0.16,1,0.3,1) 0.45s both",
        }}
      >
        <div
          style={{
            padding: "14px 26px",
            border: "1.5px solid oklch(98% 0.005 90 / 0.4)",
            borderRadius: 100,
            fontSize: 14,
          }}
        >
          4 – 7 DIC 2026
        </div>
        <div
          style={{
            padding: "14px 26px",
            border: "1.5px solid oklch(98% 0.005 90 / 0.4)",
            borderRadius: 100,
            fontSize: 14,
          }}
        >
          HOTEL SEDE THE PALM · PLAYA DEL CARMEN
        </div>
      </div>

      <a
        href={TICKET_URL}
        target="_blank"
        rel="noopener"
        style={{
          position: "relative",
          zIndex: 2,
          marginTop: 44,
          background: "oklch(98% 0.005 90)",
          color: "oklch(20% 0.05 25)",
          textDecoration: "none",
          padding: "18px 44px",
          borderRadius: 100,
          fontWeight: 800,
          fontSize: 16,
          letterSpacing: 1,
          animation: "tf-in 1s cubic-bezier(0.16,1,0.3,1) 0.6s both",
        }}
      >
        COMPRAR BOLETOS / GET TICKETS
      </a>

      <div
        style={{
          position: "absolute",
          zIndex: 2,
          bottom: 28,
          left: "50%",
          transform: "translateX(-50%)",
          animation: "tf-bob 2s ease-in-out infinite",
          fontSize: 26,
          opacity: 0.7,
        }}
      >
        ↓
      </div>
    </section>
  );
}
