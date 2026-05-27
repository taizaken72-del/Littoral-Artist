import { useCallback, useEffect, useRef, useState } from "react";
import logoPath from "@assets/LITTORAL_-_2_1777751801101.png";

const STORAGE_KEY = "littoral_intro_seen";

// ─── Loop timing (seconds) ───────────────────────────────────────────────────
const LOGO_APPEAR_S = 2.8; // when the logo fades in after each video restart
const LOGO_HOLD_S   = 5.0; // how long the logo stays before the cycle restarts

export default function IntroOverlay() {
  // ─── TESTING: always show regardless of sessionStorage ───────────────────
  const [visible, setVisible] = useState(true);
  const [showLogo, setShowLogo] = useState(false);
  const [overlayOpacity, setOverlayOpacity] = useState(0);
  const [videoError, setVideoError] = useState(true); // assume missing until proven loadable
  const videoRef = useRef<HTMLVideoElement>(null);

  // Pre-flight check: does /intro-ocean.mp4 actually exist?
  useEffect(() => {
    let cancelled = false;
    fetch("/intro-ocean.mp4", { method: "HEAD" })
      .then(r => {
        if (cancelled) return;
        const ct = r.headers.get("content-type") ?? "";
        // Must be 200 OK *and* a video mime type (dev server serves index.html for missing files)
        setVideoError(!(r.ok && ct.startsWith("video/")));
      })
      .catch(() => {
        if (!cancelled) setVideoError(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const dismiss = useCallback(() => {
    if (typeof sessionStorage !== "undefined") sessionStorage.setItem(STORAGE_KEY, "1");
    setShowLogo(false);
    setOverlayOpacity(0);
    setTimeout(() => setVisible(false), 950);
  }, []);

  useEffect(() => {
    if (!visible) return;

    // Fade overlay in
    const fadeInTimer = setTimeout(() => setOverlayOpacity(1), 30);

    // ─── Looping cycle: video plays → logo appears → logo holds → restart ──
    const CYCLE_MS = (LOGO_APPEAR_S + LOGO_HOLD_S) * 1000;
    const timers: ReturnType<typeof setTimeout>[] = [];

    const runCycle = () => {
      setShowLogo(false);
      const v = videoRef.current;
      if (v && !videoError) {
        try {
          v.currentTime = 0;
          v.play().catch(() => {});
        } catch {}
      }
      timers.push(setTimeout(() => setShowLogo(true), LOGO_APPEAR_S * 1000));
    };

    runCycle();
    const cycleInterval = setInterval(runCycle, CYCLE_MS);

    return () => {
      clearTimeout(fadeInTimer);
      clearInterval(cycleInterval);
      timers.forEach(clearTimeout);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <>
      {/* ── DEBUG LABEL — remove when done testing ── */}
      <div
        style={{
          position: "fixed",
          bottom: 12,
          left: 12,
          zIndex: 10001,
          background: "rgba(255,50,50,0.85)",
          color: "#fff",
          fontSize: 11,
          fontFamily: "monospace",
          padding: "4px 10px",
          borderRadius: 4,
          pointerEvents: "none",
          letterSpacing: "0.05em",
        }}
      >
        INTRO ACTIVE · {videoError ? "⚠ upload /public/intro-ocean.mp4" : "▶ video"}
      </div>

      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 9999,
          background: "#000",
          opacity: overlayOpacity,
          transition: "opacity 0.95s ease-in-out",
          pointerEvents: overlayOpacity < 0.05 ? "none" : "auto",
          overflow: "hidden",
        }}
      >
        {/* ── VIDEO ──────────────────────────────────────────────────────────
            Place your ocean footage at:
              artifacts/littoral/public/intro-ocean.mp4

            Vite serves the `public/` folder at the site root, so the file
            is available at /intro-ocean.mp4 in the browser.

            Recommended specs:
              • Duration: 6–10 s
              • Resolution: 1920×1080 (landscape) or 1080×1920 (portrait)
              • Codec: H.264 (broadest compatibility)
              • Audio: muted / no audio track needed
              • Content: wave rolling onto wet sand → underwater transition
        ────────────────────────────────────────────────────────────────── */}
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          onError={() => setVideoError(true)}
          onCanPlay={() => setVideoError(false)}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: videoError ? "none" : "block",
          }}
        >
          <source src="/intro-ocean.mp4" type="video/mp4" />
          <source src="/intro-ocean.webm" type="video/webm" />
        </video>

        {/* Fallback when no video file is present yet */}
        {videoError && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(ellipse at 50% 35%, #0d3d58 0%, #041828 50%, #010c18 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexDirection: "column",
              gap: 16,
            }}
          >
            <p
              style={{
                color: "rgba(120,200,255,0.5)",
                fontFamily: "sans-serif",
                fontSize: 13,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                textAlign: "center",
                margin: 0,
              }}
            >
              Upload your ocean footage to<br />
              <span style={{ color: "rgba(120,200,255,0.85)", fontWeight: 600 }}>
                artifacts/littoral/public/intro-ocean.mp4
              </span>
            </p>
          </div>
        )}

        {/* Subtle dark vignette over the video */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse at 50% 50%, transparent 40%, rgba(0,0,0,0.45) 100%)",
            pointerEvents: "none",
          }}
        />

        {/* LITTORAL logo */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            pointerEvents: "none",
            opacity: showLogo ? 1 : 0,
            transition: "opacity 1.2s ease-in-out",
          }}
        >
          <img
            src={logoPath}
            alt="LITTORAL"
            style={{
              width: "min(420px, 60vw)",
              mixBlendMode: "screen",
              filter:
                "brightness(0) invert(1) drop-shadow(0 2px 32px rgba(80,180,255,0.5))",
            }}
          />
        </div>

        {/* Skip Intro */}
        <button
          onClick={dismiss}
          style={{
            position: "absolute",
            top: 24,
            right: 24,
            background: "transparent",
            border: "1px solid rgba(255,255,255,0.30)",
            color: "rgba(255,255,255,0.60)",
            padding: "7px 18px",
            fontSize: 10,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            fontFamily: "sans-serif",
            cursor: "pointer",
            transition: "color 0.2s, border-color 0.2s",
            zIndex: 1,
          }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,1)";
            (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(255,255,255,0.7)";
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.60)";
            (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(255,255,255,0.30)";
          }}
        >
          Skip Intro
        </button>
      </div>
    </>
  );
}
