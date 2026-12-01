import React from "react";
import { AbsoluteFill, Img, random, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { C, display, FONT } from "../theme";

// Seamless loop: every motion is periodic over the composition length.
const TAU = Math.PI * 2;

export const Snow: React.FC<{ count: number }> = ({ count }) => {
  const f = useCurrentFrame();
  const { durationInFrames: D, width: W, height: H } = useVideoConfig();
  return (
    <>
      {Array.from({ length: count }, (_, i) => {
        const depth = random(`d${i}`); // 0 far → 1 near
        const laps = depth > 0.6 ? 2 : 1; // integer laps keep the loop seamless
        const size = 3 + depth * 9;
        const x0 = random(`x${i}`) * W;
        const y0 = random(`y${i}`) * (H + 40);
        const y = ((y0 + (f / D) * laps * (H + 40)) % (H + 40)) - 20;
        const sway = Math.sin(TAU * (f / D) * (1 + (i % 3)) + random(`p${i}`) * TAU) * (6 + depth * 14);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x0 + sway,
              top: y,
              width: size,
              height: size,
              borderRadius: "50%",
              background: "white",
              opacity: 0.35 + depth * 0.6,
              filter: depth < 0.3 ? "blur(1.5px)" : undefined,
            }}
          />
        );
      })}
    </>
  );
};

const BULB_COLORS = [C.pop, C.sky, "oklch(70% 0.19 263)", "white"];

export const Garland: React.FC = () => {
  const f = useCurrentFrame();
  const { durationInFrames: D, width: W, height: H } = useVideoConfig();
  const dy = H > 1080 ? 230 : 0; // clear of the Stories header in vertical
  const N = 15;
  const sag = (x: number) => dy + 70 + Math.sin((x / W) * Math.PI) * 70;
  const path = Array.from({ length: 41 }, (_, k) => {
    const x = (k / 40) * W;
    return `${k ? "L" : "M"}${x},${sag(x)}`;
  }).join(" ");
  return (
    <>
      <svg width={W} height={dy + 220} style={{ position: "absolute", top: 0, left: 0 }}>
        <path d={path} fill="none" stroke="oklch(35% 0.05 266)" strokeWidth={3} />
      </svg>
      {Array.from({ length: N }, (_, i) => {
        const x = ((i + 0.5) / N) * W;
        const glow = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(TAU * (f / D) * 2 + i * 1.7));
        const color = BULB_COLORS[i % BULB_COLORS.length];
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x - 11,
              top: sag(x) + 2,
              width: 22,
              height: 30,
              borderRadius: "50% 50% 50% 50% / 40% 40% 60% 60%",
              background: color,
              opacity: glow,
              boxShadow: `0 0 ${18 + glow * 26}px ${4 + glow * 8}px ${color}`,
            }}
          />
        );
      })}
    </>
  );
};

export const Christmas: React.FC = () => {
  const f = useCurrentFrame();
  const { durationInFrames: D, height: H } = useVideoConfig();
  const top = (H - 1080) / 2; // square layout centred in any frame height
  const bob = Math.sin(TAU * (f / D)) * 12;
  const star = 0.5 + 0.5 * Math.sin(TAU * (f / D) * 2);
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(90% 70% at 50% 42%, oklch(30% 0.09 264) 0%, ${C.night} 70%)`,
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      <Snow count={Math.round((70 * H) / 1080)} />
      <Garland />

      <div style={{ position: "absolute", left: 0, top, width: 1080, height: 1080, display: "flex", flexDirection: "column", alignItems: "center", scale: H > 1080 ? "1.12" : undefined }}>
      {/* star glow behind the lime square */}
      <div
        style={{
          position: "absolute",
          left: 687,
          top: 280 + bob,
          width: 160,
          height: 160,
          borderRadius: "50%",
          background: `radial-gradient(circle, oklch(89% 0.19 125 / ${0.35 + star * 0.4}) 0%, transparent 65%)`,
          translate: "-50% -50%",
          scale: `${1 + star * 0.35}`,
        }}
      />
      {/* 4-point sparkle on the "star" */}
      <svg
        width={120}
        height={120}
        viewBox="-1 -1 2 2"
        style={{ position: "absolute", left: 627, top: 220 + bob, opacity: 0.35 + star * 0.65, rotate: `${(f / D) * 90}deg`, scale: `${0.7 + star * 0.4}` }}
      >
        <path d="M0,-1 Q0.08,-0.08 1,0 Q0.08,0.08 0,1 Q-0.08,0.08 -1,0 Q-0.08,-0.08 0,-1Z" fill="white" />
      </svg>

      {/* Blender-rendered 3D mark (final, assembled frame) */}
      <Img
        src={staticFile("mark/mark_0096.webp")}
        style={{ position: "absolute", width: 640, top: 120 + bob, left: 220 }}
      />

      <div style={{ position: "absolute", top: 700, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={{ ...display, fontSize: 104, color: C.nightInk, textAlign: "center" }}>
          Merry <span style={{ color: C.pop }}>Christmas</span>
        </div>
        <div style={{ marginTop: 40, fontFamily: FONT, fontSize: 32, color: C.nightMuted }}>
          Layò · layothedeveloper.com
        </div>
      </div>
      </div>
    </AbsoluteFill>
  );
};
