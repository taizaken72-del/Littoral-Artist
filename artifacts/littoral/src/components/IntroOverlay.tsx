import { useEffect, useState } from "react";

// Persistent looping ocean video background.
// A logo appears for ~4s on first paint then fades out; the video keeps playing forever.
const LOGO_HOLD_MS = 4000;
const LOGO_FADE_MS = 1200;

export default function IntroOverlay() {
  const [videoError, setVideoError] = useState(false);
  const [logoVisible, setLogoVisible] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLogoVisible(false), LOGO_HOLD_MS);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      {/* Fixed full-viewport video background, always behind page content */}
      <div
        aria-hidden
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 0,
          pointerEvents: "none",
          background: "#04121c",
          overflow: "hidden",
        }}
      >
        {!videoError && (
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            onError={() => setVideoError(true)}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              filter: "contrast(1.08) saturate(1.12) brightness(0.96)",
            }}
          >
            <source src="/intro-ocean.webm" type="video/webm" />
            <source src="/intro-ocean.mp4" type="video/mp4" />
          </video>
        )}

        {/* Soft vignette over the video for cinematic depth */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse at 50% 50%, transparent 40%, rgba(0,0,0,0.45) 100%)",
            pointerEvents: "none",
          }}
        />
      </div>

      {/* Opening logo flourish — 4s hold, then fades, never returns */}
      <div
        aria-hidden
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 50,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          pointerEvents: "none",
          opacity: logoVisible ? 1 : 0,
          transition: `opacity ${LOGO_FADE_MS}ms ease-in-out`,
        }}
      >
        <div
          style={{
            color: "#F8F6F2",
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: 300,
            fontSize: "clamp(48px, 9vw, 120px)",
            letterSpacing: "0.35em",
            textIndent: "0.35em",
            textShadow: "0 2px 40px rgba(0,0,0,0.7), 0 0 80px rgba(0,0,0,0.4)",
            textAlign: "center",
          }}
        >
          LITTORAL
        </div>
      </div>
    </>
  );
}
