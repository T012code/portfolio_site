import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { C, display, EASE_IN_OUT, EASE_SPRING, FONT, tween } from "../theme";
import { Garland, Snow } from "./Christmas";

// "Happy New Month" for December: a desk calendar flips from Nov 30 to Dec 1.
// Timeline (180 frames @30fps): Nov page holds → flips away → Dec 1 + greeting → fade back to loop.
const FLIP: [number, number] = [36, 64];
const REVEAL = FLIP[1] - 6;
const CARD_W = 440;
const CARD_H = 450;

const Rings: React.FC = () => (
  <>
    {[0.28, 0.72].map((x) => (
      <div
        key={x}
        style={{
          position: "absolute",
          left: CARD_W * x - 11,
          top: -26,
          width: 22,
          height: 54,
          borderRadius: 12,
          background: `linear-gradient(90deg, oklch(70% 0.02 260), oklch(92% 0.01 260) 45%, oklch(62% 0.02 260))`,
          boxShadow: "0 4px 8px oklch(0% 0 0 / 0.35)",
          zIndex: 3,
        }}
      />
    ))}
  </>
);

const Page: React.FC<{
  month: string;
  day: string;
  weekday: string;
  band: string;
  bandInk: string;
  snowCap?: boolean;
  style?: React.CSSProperties;
}> = ({ month, day, weekday, band, bandInk, snowCap, style }) => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      borderRadius: 34,
      background: C.card,
      overflow: "visible",
      boxShadow: "0 30px 80px -20px oklch(0% 0 0 / 0.6)",
      backfaceVisibility: "hidden",
      ...style,
    }}
  >
    <div
      style={{
        height: 130,
        borderRadius: "34px 34px 0 0",
        background: band,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: FONT,
        fontWeight: 700,
        fontStretch: "115%",
        fontSize: 46,
        letterSpacing: "0.14em",
        color: bandInk,
        paddingTop: 14,
      }}
    >
      {month}
    </div>
    {snowCap ? (
      <svg
        width={CARD_W + 16}
        height={64}
        viewBox="0 0 456 64"
        style={{ position: "absolute", left: -8, top: -22, zIndex: 2, filter: "drop-shadow(0 3px 3px oklch(0% 0 0 / 0.15))" }}
      >
        <path
          d="M8 40 C 8 14, 40 8, 70 14 C 110 2, 150 6, 180 16 C 220 4, 270 2, 300 14 C 340 4, 400 6, 430 16 C 452 22, 452 40, 440 44
             L 430 44 C 428 56, 412 58, 410 44 L 300 44 C 298 60, 278 62, 276 44 L 140 44 C 138 54, 124 55, 122 44 L 16 44 C 10 44, 8 42, 8 40 Z"
          fill="white"
        />
      </svg>
    ) : null}
    <div
      style={{
        ...display,
        fontSize: 230,
        lineHeight: 1,
        color: C.ink,
        textAlign: "center",
        marginTop: 34,
      }}
    >
      {day}
    </div>
    <div style={{ fontFamily: FONT, fontSize: 34, fontWeight: 560, color: C.inkMuted, textAlign: "center", marginTop: 10 }}>
      {weekday}
    </div>
  </div>
);

const Sparkle: React.FC<{ size: number; o: number; rot: number }> = ({ size, o, rot }) => (
  <svg width={size} height={size} viewBox="-1 -1 2 2" style={{ opacity: o, rotate: `${rot}deg` }}>
    <path d="M0,-1 Q0.08,-0.08 1,0 Q0.08,0.08 0,1 Q-0.08,0.08 -1,0 Q-0.08,-0.08 0,-1Z" fill={C.pop} />
  </svg>
);

export const NewMonth: React.FC = () => {
  const f = useCurrentFrame();
  const { durationInFrames: D, height: H } = useVideoConfig();
  const top = (H - 1080) / 2;
  const flip = tween(f, FLIP, [0, 1], EASE_IN_OUT);
  const loopFade = tween(f, [D - 14, D], [1, 0], EASE_IN_OUT) * tween(f, [0, 10], [0, 1]);
  const pop = tween(f, [REVEAL, REVEAL + 14], [0, 1], EASE_SPRING);
  const twinkle = 0.6 + 0.4 * Math.sin((f / D) * Math.PI * 2 * 3);

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(90% 70% at 50% 40%, oklch(30% 0.09 264) 0%, ${C.night} 70%)`,
        overflow: "hidden",
      }}
    >
      <Snow count={Math.round((60 * H) / 1080)} />
      <Garland />

      <div
        style={{
          position: "absolute",
          left: 0,
          top,
          width: 1080,
          height: 1080,
          opacity: loopFade,
          scale: H > 1080 ? "1.12" : undefined,
        }}
      >
        {/* glow behind the calendar after the flip */}
        <div
          style={{
            position: "absolute",
            left: 540,
            top: 460,
            width: 760,
            height: 760,
            translate: "-50% -50%",
            borderRadius: "50%",
            background: "radial-gradient(circle, oklch(89% 0.19 125 / 0.22) 0%, transparent 62%)",
            opacity: pop,
          }}
        />

        {/* calendar */}
        <div
          style={{
            position: "absolute",
            left: 540 - CARD_W / 2,
            top: 232,
            width: CARD_W,
            height: CARD_H,
            perspective: 1400,
            scale: `${1 + pop * 0.04 - tween(f, [REVEAL + 8, REVEAL + 20], [0, 0.04])}`,
          }}
        >
          <Page month="DECEMBER" day="1" weekday="Tuesday" band={C.accent} bandInk={C.nightInk} snowCap />
          {flip < 1 ? (
            <Page
              month="NOVEMBER"
              day="30"
              weekday="Monday"
              band={C.nightSurface}
              bandInk={C.nightMuted}
              style={{
                transformOrigin: "50% 0%",
                rotate: `x ${flip * 100}deg`,
                filter: `brightness(${1 - flip * 0.35})`,
                opacity: tween(f, [FLIP[0] + 14, FLIP[1]], [1, 0]),
                zIndex: 4,
              }}
            />
          ) : null}
          <Rings />

          {/* sparkles on reveal */}
          <div style={{ position: "absolute", right: -46, top: -54, scale: `${pop}` }}>
            <Sparkle size={92} o={twinkle} rot={(f / D) * 90} />
          </div>
          <div style={{ position: "absolute", left: -40, bottom: 40, scale: `${pop * 0.6}` }}>
            <Sparkle size={70} o={1.6 - twinkle} rot={-(f / D) * 90} />
          </div>
        </div>

        {/* greeting */}
        <div
          style={{
            ...display,
            position: "absolute",
            top: 738,
            width: 1080,
            textAlign: "center",
            fontSize: 90,
            color: C.nightInk,
            opacity: tween(f, [REVEAL + 4, REVEAL + 14], [0, 1]),
            translate: `0 ${tween(f, [REVEAL + 4, REVEAL + 22], [40, 0], EASE_SPRING)}px`,
          }}
        >
          Happy <span style={{ color: C.pop }}>New Month</span>
        </div>
        <div
          style={{
            position: "absolute",
            top: 858,
            width: 1080,
            textAlign: "center",
            fontFamily: FONT,
            fontSize: 42,
            fontWeight: 560,
            color: C.sky,
            opacity: tween(f, [REVEAL + 14, REVEAL + 24], [0, 1]),
          }}
        >
          Welcome to December
        </div>
        <div
          style={{
            position: "absolute",
            top: 948,
            width: 1080,
            textAlign: "center",
            fontFamily: FONT,
            fontSize: 32,
            color: C.nightMuted,
            opacity: tween(f, [REVEAL + 20, REVEAL + 30], [0, 1]),
          }}
        >
          Layò · layothedeveloper.com
        </div>
      </div>
    </AbsoluteFill>
  );
};
