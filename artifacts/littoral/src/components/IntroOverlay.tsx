import { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import logoPath from "@assets/LITTORAL_-_2_1777751801101.png";

const STORAGE_KEY = "littoral_intro_seen";

const BG_VERT = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`;

const BG_FRAG = `
varying vec2 vUv;
uniform float uTime;
uniform float uDepth;

float caustic(vec2 p, float t) {
  float v  = sin(p.x * 4.5 + p.y * 3.0  + t * 1.10) * 0.50;
       v += sin(p.x * -3.2 + p.y * 5.5  + t * 0.85) * 0.30;
       v += sin(p.x *  6.0 + p.y * -2.5 + t * 1.40) * 0.20;
       v += sin(length(p - vec2(0.35, 0.65)) * 7.0 - t * 1.80) * 0.15;
       v += sin(length(p - vec2(0.65, 0.35)) * 9.0 - t * 2.20) * 0.10;
  return v;
}

void main() {
  vec3 surfColor = vec3(0.03, 0.18, 0.28);
  vec3 midColor  = vec3(0.01, 0.09, 0.18);
  vec3 deepColor = vec3(0.003, 0.03, 0.09);

  float d = clamp(uDepth, 0.0, 1.0);
  vec3 col = mix(surfColor, midColor, d);
  col = mix(col, deepColor, max(0.0, d - 0.4) * 1.5);
  col = mix(col, deepColor * 0.5, (1.0 - vUv.y) * 0.35 * d);

  float cs = max(0.0, 1.0 - d * 2.0);
  if (cs > 0.001) {
    float c = caustic(vUv * 2.8, uTime * 0.38);
    c = smoothstep(-0.2, 1.2, c);
    col += vec3(0.08, 0.40, 0.62) * c * cs * 0.35;
  }

  float rs = max(0.0, 1.0 - d * 1.3) * 0.12;
  if (rs > 0.001) {
    float a = atan(vUv.x - 0.5, 1.0) * 4.0;
    float ray = pow(max(0.0, sin(a * 4.0 + uTime * 0.18) * 0.5 + 0.5), 3.0);
    ray *= (1.0 - vUv.y) * rs;
    col += vec3(0.08, 0.38, 0.58) * ray;
  }

  gl_FragColor = vec4(col, 1.0);
}`;

const WATER_VERT = `
varying vec2 vUv;
varying float vWaveH;
uniform float uTime;
void main() {
  vUv = uv;
  vec3 p = position;
  float w  = sin(p.x * 2.8 + uTime * 1.70) * 0.090;
       w += sin(p.y * 3.5 + uTime * 1.20) * 0.070;
       w += sin((p.x - p.y) * 2.2 + uTime * 0.95) * 0.045;
       w += sin(p.x * 5.5 - uTime * 2.80) * 0.020;
  p.z += w;
  vWaveH = w;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}`;

const WATER_FRAG = `
varying vec2 vUv;
varying float vWaveH;
uniform float uTime;
uniform float uOpacity;
void main() {
  vec3 water = vec3(0.06, 0.32, 0.48);
  vec3 foam  = vec3(0.72, 0.88, 0.95);
  float f = smoothstep(0.04, 0.11, abs(vWaveH));
  vec3 col = mix(water, foam, f * 0.55);
  float spec = pow(max(0.0, sin(vUv.x * 9.0 + uTime * 2.2) * sin(vUv.y * 7.0 + uTime * 1.7)), 5.0) * 0.25;
  col += vec3(0.85, 0.93, 1.0) * spec;
  float alpha = clamp(0.55 + abs(vWaveH) * 4.0, 0.0, 0.88) * uOpacity;
  gl_FragColor = vec4(col, alpha);
}`;

const BUBBLE_VERT = `
attribute float aSize;
attribute float aOffset;
attribute float aSpeed;
attribute vec2 aXZ;
uniform float uTime;
uniform float uProgress;
varying float vAlpha;
void main() {
  float t  = fract(uTime * aSpeed + aOffset);
  float x  = aXZ.x + sin(t * 6.28318 + aOffset * 5.0) * 0.25;
  float y  = mix(-2.5, 3.5, t);
  float z  = aXZ.y;
  vec4 mv  = modelViewMatrix * vec4(x, y, z, 1.0);
  float fi = smoothstep(0.0,  0.08, t);
  float fo = 1.0 - smoothstep(0.82, 1.0, t);
  vAlpha   = fi * fo * clamp(uProgress, 0.0, 1.0);
  gl_PointSize = aSize * (180.0 / -mv.z);
  gl_Position  = projectionMatrix * mv;
}`;

const BUBBLE_FRAG = `
varying float vAlpha;
void main() {
  vec2 uv  = gl_PointCoord - 0.5;
  float r  = length(uv);
  float ring = smoothstep(0.50, 0.44, r) * smoothstep(0.28, 0.36, r);
  float fill = smoothstep(0.50, 0.44, r) * 0.07;
  float a    = (ring + fill) * vAlpha;
  if (a < 0.01) discard;
  gl_FragColor = vec4(mix(vec3(0.38, 0.78, 0.95), vec3(1.0), 0.55), a);
}`;

const MOTE_VERT = `
attribute float aOffset;
attribute float aSpeed;
attribute vec3 aDir;
uniform float uTime;
uniform float uProgress;
varying float vAlpha;
void main() {
  vec3 p = position + aDir * mod(uTime * aSpeed + aOffset, 1.0) * 2.0;
  p.y = mod(p.y + 3.0, 6.0) - 3.0;
  vAlpha = clamp(uProgress, 0.0, 1.0) * 0.30;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = 2.0 * (150.0 / -mv.z);
  gl_Position  = projectionMatrix * mv;
}`;

const MOTE_FRAG = `
varying float vAlpha;
void main() {
  float r = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.0, r) * vAlpha;
  if (a < 0.01) discard;
  gl_FragColor = vec4(0.7, 0.9, 1.0, a);
}`;

export default function IntroOverlay() {
  // ─── TESTING: always show regardless of sessionStorage ───
  const [visible, setVisible] = useState(true);
  const [showLogo, setShowLogo] = useState(false);
  const [overlayOpacity, setOverlayOpacity] = useState(0);
  const [webglActive, setWebglActive] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const dismiss = useCallback(() => {
    if (typeof sessionStorage !== "undefined") sessionStorage.setItem(STORAGE_KEY, "1");
    setShowLogo(false);
    setOverlayOpacity(0);
    setTimeout(() => setVisible(false), 950);
  }, []);

  useEffect(() => {
    if (!visible) return;

    const fadeIn = setTimeout(() => setOverlayOpacity(1), 30);

    const canvas = canvasRef.current;
    if (!canvas) return;

    let animFrame: number;
    const t0 = performance.now();

    // Check WebGL availability — if unavailable use CSS fallback (canvas hidden)
    const testCanvas = document.createElement("canvas");
    const glTest = testCanvas.getContext("webgl2") ?? testCanvas.getContext("webgl");
    if (!glTest) {
      // No WebGL: CSS-only mode — canvas stays hidden, overlay still shows
      setWebglActive(false);
      return;
    }

    setWebglActive(true);
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    } catch {
      setWebglActive(false);
      return;
    }
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.autoClear = false;

    // Background full-screen quad
    const bgScene = new THREE.Scene();
    const bgCam   = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const bgGeo   = new THREE.PlaneGeometry(2, 2);
    const bgUni   = { uTime: { value: 0 }, uDepth: { value: 0 } };
    const bgMat   = new THREE.ShaderMaterial({
      vertexShader: BG_VERT, fragmentShader: BG_FRAG,
      uniforms: bgUni, depthTest: false, depthWrite: false,
    });
    bgScene.add(new THREE.Mesh(bgGeo, bgMat));

    // Main perspective scene
    const scene  = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 0.01, 200);
    camera.position.set(0, 3.5, 7);

    // Water surface
    const waterGeo = new THREE.PlaneGeometry(30, 30, 80, 80);
    const waterUni = { uTime: { value: 0 }, uOpacity: { value: 1.0 } };
    const waterMat = new THREE.ShaderMaterial({
      vertexShader: WATER_VERT, fragmentShader: WATER_FRAG,
      uniforms: waterUni, transparent: true, side: THREE.DoubleSide,
    });
    const waterMesh = new THREE.Mesh(waterGeo, waterMat);
    waterMesh.rotation.x = -Math.PI / 2;
    scene.add(waterMesh);

    // Bubbles
    const NB = 150;
    const bPos = new Float32Array(NB * 3);
    const bSz  = new Float32Array(NB);
    const bOff = new Float32Array(NB);
    const bSpd = new Float32Array(NB);
    const bXZ  = new Float32Array(NB * 2);
    for (let i = 0; i < NB; i++) {
      bSz[i]      = 3 + Math.random() * 9;
      bOff[i]     = Math.random();
      bSpd[i]     = 0.18 + Math.random() * 0.32;
      bXZ[i * 2]  = (Math.random() - 0.5) * 10;
      bXZ[i*2+1]  = (Math.random() - 0.5) * 3;
    }
    const bGeo = new THREE.BufferGeometry();
    bGeo.setAttribute("position", new THREE.BufferAttribute(bPos, 3));
    bGeo.setAttribute("aSize",    new THREE.BufferAttribute(bSz,  1));
    bGeo.setAttribute("aOffset",  new THREE.BufferAttribute(bOff, 1));
    bGeo.setAttribute("aSpeed",   new THREE.BufferAttribute(bSpd, 1));
    bGeo.setAttribute("aXZ",      new THREE.BufferAttribute(bXZ,  2));
    const bUni = { uTime: { value: 0 }, uProgress: { value: 0 } };
    const bMat = new THREE.ShaderMaterial({
      vertexShader: BUBBLE_VERT, fragmentShader: BUBBLE_FRAG,
      uniforms: bUni, transparent: true, depthWrite: false,
    });
    scene.add(new THREE.Points(bGeo, bMat));

    // Motes
    const NM = 200;
    const mPos = new Float32Array(NM * 3);
    const mOff = new Float32Array(NM);
    const mSpd = new Float32Array(NM);
    const mDir = new Float32Array(NM * 3);
    for (let i = 0; i < NM; i++) {
      mPos[i*3]   = (Math.random() - 0.5) * 12;
      mPos[i*3+1] = (Math.random() - 0.5) * 6;
      mPos[i*3+2] = (Math.random() - 0.5) * 6;
      mOff[i]     = Math.random();
      mSpd[i]     = 0.05 + Math.random() * 0.15;
      mDir[i*3]   = (Math.random() - 0.5) * 0.2;
      mDir[i*3+1] = 0.05 + Math.random() * 0.10;
      mDir[i*3+2] = (Math.random() - 0.5) * 0.1;
    }
    const mGeo = new THREE.BufferGeometry();
    mGeo.setAttribute("position", new THREE.BufferAttribute(mPos, 3));
    mGeo.setAttribute("aOffset",  new THREE.BufferAttribute(mOff, 1));
    mGeo.setAttribute("aSpeed",   new THREE.BufferAttribute(mSpd, 1));
    mGeo.setAttribute("aDir",     new THREE.BufferAttribute(mDir, 3));
    const mUni = { uTime: { value: 0 }, uProgress: { value: 0 } };
    const mMat = new THREE.ShaderMaterial({
      vertexShader: MOTE_VERT, fragmentShader: MOTE_FRAG,
      uniforms: mUni, transparent: true, depthWrite: false,
    });
    scene.add(new THREE.Points(mGeo, mMat));

    const logoTimer = setTimeout(() => setShowLogo(true), 2800);
    const endTimer  = setTimeout(dismiss, 5200);

    const onResize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight, false);
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
    };
    window.addEventListener("resize", onResize);

    const animate = () => {
      animFrame = requestAnimationFrame(animate);
      const sec = (performance.now() - t0) / 1000;

      bgUni.uTime.value    = sec;
      waterUni.uTime.value = sec;
      bUni.uTime.value     = sec;
      mUni.uTime.value     = sec;

      // Dive 0→1 over first 2.5 s (starts at 0.3 s)
      const dive = Math.min(1, Math.max(0, (sec - 0.3) / 2.2));
      bgUni.uDepth.value = dive;

      camera.position.y = THREE.MathUtils.lerp(3.5, -1.2, dive);
      camera.position.z = THREE.MathUtils.lerp(7.0,  4.5, dive);
      camera.rotation.x = THREE.MathUtils.lerp(0.0, -0.15, dive);

      if (sec > 2.5) {
        const st = sec - 2.5;
        camera.position.x = Math.sin(st * 0.40) * 0.12;
        camera.rotation.z = Math.sin(st * 0.30) * 0.015;
      }

      waterUni.uOpacity.value = Math.max(0, 1 - dive * 2.5);

      const sub = Math.min(1, Math.max(0, (sec - 1.0) / 1.2));
      bUni.uProgress.value = sub;
      mUni.uProgress.value = sub;

      renderer.clear();
      renderer.render(bgScene, bgCam);
      renderer.clearDepth();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      clearTimeout(fadeIn);
      clearTimeout(logoTimer);
      clearTimeout(endTimer);
      cancelAnimationFrame(animFrame);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      for (const o of [bgGeo, bgMat, waterGeo, waterMat, bGeo, bMat, mGeo, mMat] as any[]) {
        o.dispose?.();
      }
    };
  }, [visible, dismiss]);

  if (!visible) return null;

  return (
    <>
      {/* ── DEBUG LABEL — always visible when mounted ── */}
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
        INTRO ACTIVE · WebGL: {webglActive ? "✓ ON" : "✗ CSS fallback"}
      </div>

      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 9999,
          opacity: overlayOpacity,
          transition: "opacity 0.95s ease-in-out",
          pointerEvents: overlayOpacity < 0.05 ? "none" : "auto",
          /* CSS fallback background — always present, WebGL canvas sits on top */
          background: webglActive
            ? "#000"
            : "radial-gradient(ellipse at 50% 30%, #082840 0%, #041520 55%, #010810 100%)",
        }}
      >
        {/* WebGL canvas — hidden when WebGL unavailable */}
        <canvas
          ref={canvasRef}
          style={{
            display: "block",
            width: "100%",
            height: "100%",
            position: "absolute",
            inset: 0,
            opacity: webglActive ? 1 : 0,
          }}
        />

        {/* CSS-only animated caustic shimmer — shows when WebGL unavailable */}
        {!webglActive && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              overflow: "hidden",
              background:
                "radial-gradient(ellipse at 50% 20%, #0d4a6e 0%, #041520 60%, #010810 100%)",
            }}
          >
            {/* animated shimmer rings */}
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                style={{
                  position: "absolute",
                  borderRadius: "50%",
                  border: "1px solid rgba(100,200,255,0.12)",
                  width: `${220 + i * 120}px`,
                  height: `${120 + i * 70}px`,
                  left: "50%",
                  top: "28%",
                  transform: "translate(-50%,-50%)",
                  animation: `shimmerRing ${3.5 + i * 0.6}s ease-in-out infinite alternate`,
                  animationDelay: `${i * 0.4}s`,
                }}
              />
            ))}
            {/* light rays */}
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                style={{
                  position: "absolute",
                  top: 0,
                  left: `${20 + i * 15}%`,
                  width: "1px",
                  height: "60%",
                  background:
                    "linear-gradient(to bottom, rgba(100,200,255,0.18), transparent)",
                  animation: `sway ${4 + i * 0.8}s ease-in-out infinite alternate`,
                  animationDelay: `${i * 0.5}s`,
                  transformOrigin: "top center",
                }}
              />
            ))}
            <style>{`
              @keyframes shimmerRing {
                from { opacity: 0.4; transform: translate(-50%,-50%) scaleX(1); }
                to   { opacity: 0.9; transform: translate(-50%,-50%) scaleX(1.08); }
              }
              @keyframes sway {
                from { transform: rotate(-6deg); opacity: 0.5; }
                to   { transform: rotate(6deg);  opacity: 1; }
              }
            `}</style>
          </div>
        )}

        {/* Logo */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            pointerEvents: "none",
            opacity: showLogo ? 1 : 0,
            transition: "opacity 1.1s ease-in-out",
          }}
        >
          <img
            src={logoPath}
            alt="LITTORAL"
            style={{
              width: "min(420px, 62vw)",
              mixBlendMode: "screen",
              filter: "brightness(0) invert(1) drop-shadow(0 0 24px rgba(100,200,255,0.45))",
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
