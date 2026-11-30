import { CheckCircle, LockSimple, Sparkle } from "@phosphor-icons/react/dist/ssr";
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C, display, EASE_SPRING, envelope, tween } from "../theme";

// Value words on midnight, one per beat — "Reliable ✓" from the reference, in Layò's palette.
const WORDS = [
  { text: "Reliable", Icon: CheckCircle },
  { text: "Secure", Icon: LockSimple },
  { text: "Polished", Icon: Sparkle },
];
const BEAT = 22;

export const Intro: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: C.night, alignItems: "center", justifyContent: "center" }}>
      {/* drifting glow orb */}
      <div
        style={{
          position: "absolute",
          width: 420,
          height: 420,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${C.sky} 0%, ${C.accent} 35%, transparent 70%)`,
          filter: "blur(30px)",
          opacity: tween(f, [0, 20], [0, 0.55]),
          left: tween(f, [0, 80], [380, 1180]),
          top: tween(f, [0, 80], [620, 520]),
        }}
      />
      {WORDS.map(({ text, Icon }, i) => {
        const s = i * BEAT;
        const o = envelope(f, s, s + 8, s + BEAT - 4, s + BEAT + 2);
        return (
          <div
            key={text}
            style={{
              position: "absolute",
              display: "flex",
              alignItems: "center",
              gap: 28,
              opacity: o,
              filter: `blur(${(1 - o) * 14}px)`,
              translate: `0 ${tween(f, [s, s + 10], [30, 0])}px`,
            }}
          >
            <span style={{ ...display, fontSize: 150, color: C.nightInk }}>{text}</span>
            <span style={{ scale: `${tween(f, [s + 4, s + 14], [0, 1], EASE_SPRING)}`, display: "flex" }}>
              <Icon size={110} weight="fill" color={i === 0 ? C.pop : C.sky} />
            </span>
          </div>
        );
      })}
      {/* closing dash that stretches into the next scene */}
      <div
        style={{
          position: "absolute",
          height: 10,
          borderRadius: 10,
          background: C.nightInk,
          width: tween(f, [66, 78], [0, 2000]),
          opacity: tween(f, [64, 66], [0, 1]),
        }}
      />
    </AbsoluteFill>
  );
};
