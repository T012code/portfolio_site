import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { C, display, envelope, FONT, tween } from "../theme";
import { Wordmark } from "../ui";

// Blender-rendered mark (public/mark/mark_0001..0096.png, transparent) over the site's cobalt.
export const MARK_FRAMES = 96;

export const Logo: React.FC = () => {
  const f = useCurrentFrame();
  const idx = Math.min(MARK_FRAMES, f + 1);
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(120% 90% at 50% 40%, oklch(60% 0.2 260) 0%, ${C.accent} 45%, ${C.accentStrong} 100%)`,
        alignItems: "center",
      }}
    >
      {/* faint blueprint grid, like the preloader */}
      <AbsoluteFill
        style={{
          backgroundImage:
            "linear-gradient(oklch(100% 0 0 / 0.07) 1px, transparent 1px), linear-gradient(90deg, oklch(100% 0 0 / 0.07) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
          opacity: tween(f, [0, 30], [0, 1]),
          maskImage: "radial-gradient(circle at 50% 45%, black 20%, transparent 70%)",
        }}
      />
      <Img
        src={staticFile(`mark/mark_${String(idx).padStart(4, "0")}.webp`)}
        style={{ position: "absolute", top: 10, width: 840, left: 540 }}
      />
      <div
        style={{
          position: "absolute",
          top: 730,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
        }}
      >
        <div
          style={{
            opacity: tween(f, [44, 60], [0, 1]),
            translate: `0 ${tween(f, [44, 62], [24, 0])}px`,
          }}
        >
          <Wordmark width={260} color={C.nightInk} />
        </div>
        <div
          style={{
            ...display,
            fontFamily: FONT,
            fontSize: 64,
            color: C.nightInk,
            opacity: envelope(f, 56, 70, 200, 201),
            clipPath: `inset(0 ${tween(f, [56, 78], [100, 0])}% 0 0)`,
          }}
        >
          Everything is <span style={{ color: C.pop }}>possible.</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
