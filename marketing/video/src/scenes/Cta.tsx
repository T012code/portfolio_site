import { ArrowUpRight, EnvelopeSimple } from "@phosphor-icons/react/dist/ssr";
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C, display, EASE_SPRING, FONT, tween } from "../theme";
import { Mark } from "../ui";

export const Cta: React.FC = () => {
  const f = useCurrentFrame();
  const shine = tween(f, [50, 80], [-30, 130], (t) => t);
  return (
    <AbsoluteFill style={{ background: C.night, alignItems: "center", justifyContent: "center" }}>
      <div
        style={{
          position: "absolute",
          width: 900,
          height: 900,
          borderRadius: "50%",
          background: `radial-gradient(circle, oklch(55.5% 0.215 263 / 0.45), transparent 65%)`,
          scale: `${tween(f, [0, 120], [0.8, 1.15])}`,
        }}
      />
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={{ scale: `${tween(f, [0, 14], [0, 1], EASE_SPRING)}`, marginBottom: 46 }}>
          <Mark size={110} color={C.nightInk} />
        </div>
        <div
          style={{
            ...display,
            fontSize: 150,
            color: C.nightInk,
            opacity: tween(f, [6, 16], [0, 1]),
            translate: `0 ${tween(f, [6, 22], [40, 0])}px`,
          }}
        >
          Need it built?
        </div>
        <div
          style={{
            ...display,
            fontSize: 150,
            color: C.sky,
            opacity: tween(f, [16, 26], [0, 1]),
            translate: `0 ${tween(f, [16, 32], [40, 0])}px`,
          }}
        >
          Let’s talk.
        </div>

        {/* URL pill with a sweep of light */}
        <div
          style={{
            marginTop: 64,
            position: "relative",
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
            gap: 20,
            padding: "30px 56px",
            borderRadius: 999,
            background: C.pop,
            color: C.ink,
            fontFamily: FONT,
            fontWeight: 640,
            fontSize: 52,
            scale: `${tween(f, [30, 44], [0.6, 1], EASE_SPRING)}`,
            opacity: tween(f, [30, 36], [0, 1]),
          }}
        >
          layothedeveloper.com
          <ArrowUpRight size={54} weight="bold" />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: `linear-gradient(100deg, transparent ${shine - 15}%, oklch(100% 0 0 / 0.65) ${shine}%, transparent ${shine + 15}%)`,
            }}
          />
        </div>
        <div
          style={{
            marginTop: 34,
            display: "flex",
            alignItems: "center",
            gap: 14,
            fontFamily: FONT,
            fontSize: 38,
            color: C.nightMuted,
            opacity: tween(f, [42, 52], [0, 1]),
          }}
        >
          <EnvelopeSimple size={42} weight="duotone" color={C.sky} />
          hello@layothedeveloper.com
        </div>
      </div>
    </AbsoluteFill>
  );
};
