import React from "react";
import { AbsoluteFill, random, useCurrentFrame, useVideoConfig } from "remotion";
import { C, display, EASE_IN_OUT, EASE_SPRING, FONT, tween } from "../theme";
import { Mark } from "../ui";

// Timeline (180 frames @30fps): 2026 → last digit rolls to 7 → confetti + greeting → hold → fade to loop.
const ROLL = [28, 52];
const BURST = 52;

const CONFETTI_COLORS = [C.pop, C.sky, "oklch(62% 0.21 263)", "white", "oklch(89% 0.19 125)"];

const Confetti: React.FC = () => {
  const f = useCurrentFrame();
  const t = (f - BURST) / 30;
  if (t < 0) return null;
  return (
    <>
      {Array.from({ length: 140 }, (_, i) => {
        const a = random(`a${i}`) * Math.PI * 2;
        const v = 500 + random(`v${i}`) * 900;
        const x = 540 + Math.cos(a) * v * t;
        const y = 430 + Math.sin(a) * v * t * 0.8 + 900 * t * t; // gravity
        const drag = Math.exp(-t * 1.2);
        const w = 10 + random(`w${i}`) * 12;
        const isStreamer = i % 5 === 0;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 540 + (x - 540) * (0.5 + drag * 0.5),
              top: y,
              width: isStreamer ? 6 : w,
              height: isStreamer ? 34 : w * 0.55,
              borderRadius: isStreamer ? 6 : 2,
              background: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
              rotate: `${(random(`r${i}`) - 0.5) * 1400 * t}deg`,
              opacity: tween(f, [BURST + 60, BURST + 90], [1, 0]),
            }}
          />
        );
      })}
    </>
  );
};

const Digit: React.FC<{ from: string; to: string; p: number; same?: boolean }> = ({ from, to, p, same }) => (
  <span style={{ display: "block", height: "1em", lineHeight: 1, overflow: "hidden" }}>
    <span style={{ display: "flex", flexDirection: "column", translate: `0 ${-p * 1}em` }}>
      <span style={{ height: "1em" }}>{from}</span>
      <span style={{ height: "1em", color: same ? undefined : C.pop }}>{to}</span>
    </span>
  </span>
);

export const NewYear: React.FC = () => {
  const f = useCurrentFrame();
  const { durationInFrames: D, height: H } = useVideoConfig();
  const top = (H - 1080) / 2;
  const roll = tween(f, ROLL as [number, number], [0, 1], EASE_IN_OUT);
  const loopFade = tween(f, [D - 14, D], [1, 0], EASE_IN_OUT) * tween(f, [0, 10], [0, 1]);
  const flash = tween(f, [BURST, BURST + 3], [0, 1]) - tween(f, [BURST + 3, BURST + 16], [0, 1]);

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(80% 70% at 50% 40%, oklch(32% 0.12 264) 0%, ${C.night} 72%)`,
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      <div style={{ opacity: loopFade, position: "absolute", left: 0, top, width: 1080, height: 1080, scale: H > 1080 ? "1.12" : undefined, display: "flex", flexDirection: "column", alignItems: "center" }}>
        {/* burst flash ring */}
        <div
          style={{
            position: "absolute",
            left: 540,
            top: 430,
            width: 900,
            height: 900,
            translate: "-50% -50%",
            borderRadius: "50%",
            background: `radial-gradient(circle, oklch(89% 0.19 125 / 0.45) 0%, transparent 60%)`,
            opacity: flash,
            scale: `${0.4 + tween(f, [BURST, BURST + 16], [0, 1])}`,
          }}
        />

        <div style={{ position: "absolute", top: 120 }}>
          <Mark size={96} color={C.nightInk} />
        </div>

        {/* odometer year */}
        <div
          style={{
            ...display,
            position: "absolute",
            top: 300,
            fontSize: 290,
            lineHeight: 1,
            color: C.nightInk,
            letterSpacing: "-0.04em",
            scale: `${1 + tween(f, [BURST, BURST + 6], [0, 0.06]) - tween(f, [BURST + 6, BURST + 18], [0, 0.06], EASE_SPRING)}`,
          }}
        >
          <span style={{ display: "flex" }}>
            {["2", "0", "2"].map((d, i) => (
              <Digit key={i} from={d} to={d} p={0} same />
            ))}
            <Digit from="6" to="7" p={roll} />
          </span>
        </div>

        <div
          style={{
            ...display,
            position: "absolute",
            top: 640,
            fontSize: 104,
            color: C.nightInk,
            opacity: tween(f, [BURST + 4, BURST + 14], [0, 1]),
            translate: `0 ${tween(f, [BURST + 4, BURST + 22], [40, 0], EASE_SPRING)}px`,
          }}
        >
          Happy New Year
        </div>
        <div
          style={{
            position: "absolute",
            top: 790,
            fontFamily: FONT,
            fontSize: 42,
            fontWeight: 560,
            color: C.sky,
            opacity: tween(f, [BURST + 14, BURST + 24], [0, 1]),
          }}
        >
          Everything is possible.
        </div>
        <div
          style={{
            position: "absolute",
            top: 900,
            fontFamily: FONT,
            fontSize: 32,
            color: C.nightMuted,
            opacity: tween(f, [BURST + 20, BURST + 30], [0, 1]),
          }}
        >
          Layò · layothedeveloper.com
        </div>
        <Confetti />
      </div>
    </AbsoluteFill>
  );
};
