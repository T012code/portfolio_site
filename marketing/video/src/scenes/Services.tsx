import { Browser, CheckCircle, DeviceMobile, FilmSlate, Wrench } from "@phosphor-icons/react/dist/ssr";
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C, display, EASE_IN_OUT, EASE_SPRING, envelope, FONT, SHADOW_CARD, tween } from "../theme";
import { Cursor, Dots } from "../ui";

const SERVICES = [
  { label: "Mobile app", Icon: DeviceMobile },
  { label: "Web app", Icon: Browser },
  { label: "Motion video", Icon: FilmSlate },
  { label: "IT services", Icon: Wrench },
];

const Pill: React.FC<{
  label: string;
  Icon: React.ComponentType<{ size: number; weight: "duotone" | "fill"; color: string }>;
  size?: number;
  active?: number;
  width?: number;
}> = ({ label, Icon, size = 1, active = 0, width }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 20 * size,
      width,
      padding: `${26 * size}px ${44 * size}px`,
      borderRadius: 999,
      background: active > 0.5 ? C.accent : C.card,
      boxShadow: SHADOW_CARD,
      border: `1px solid ${C.rule}`,
      fontFamily: FONT,
      fontWeight: 560,
      fontSize: 44 * size,
      color: active > 0.5 ? C.nightInk : C.ink,
      whiteSpace: "nowrap",
    }}
  >
    {label}
    <Icon size={50 * size} weight={active > 0.5 ? "fill" : "duotone"} color={active > 0.5 ? C.pop : C.accent} />
  </div>
);

export const Services: React.FC = () => {
  const f = useCurrentFrame();
  const CYCLE0 = 18;
  const BEAT = 20;
  const ROW = CYCLE0 + BEAT * 4; // 98
  const CLICK = 132;

  // cursor path (tip lands on the last pill)
  const cx = tween(f, [ROW + 8, CLICK - 2], [1820, 1598], EASE_IN_OUT);
  const cy = tween(f, [ROW + 8, CLICK - 2], [980, 574], EASE_IN_OUT);
  const press = tween(f, [CLICK - 2, CLICK], [0, 1]) - tween(f, [CLICK + 1, CLICK + 5], [0, 1]);

  return (
    <AbsoluteFill style={{ background: C.paper, alignItems: "center" }}>
      {/* the question */}
      <div
        style={{
          position: "absolute",
          top: 210,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 26,
          opacity: tween(f, [0, 12], [0, 1]),
          translate: `0 ${tween(f, [0, 14], [30, 0])}px`,
        }}
      >
        <div style={{ ...display, fontSize: 96, color: C.ink }}>
          What do you need <span style={{ color: C.accent }}>built?</span>
        </div>
        <div style={{ opacity: tween(f, [ROW - 6, ROW], [1, 0]) }}>
          <Dots frame={f} color={C.accent} size={14} />
        </div>
      </div>

      {/* one service at a time */}
      {SERVICES.map((s, i) => {
        const st = CYCLE0 + i * BEAT;
        const o = envelope(f, st, st + 6, st + BEAT - 4, st + BEAT);
        if (o <= 0) return null;
        return (
          <div
            key={s.label}
            style={{
              position: "absolute",
              top: 500,
              opacity: o,
              scale: `${tween(f, [st, st + 10], [0.6, 1], EASE_SPRING)}`,
              filter: `blur(${(1 - o) * 10}px)`,
            }}
          >
            <Pill {...s} size={1.35} />
          </div>
        );
      })}

      {/* …then all of them, plus "All of it" */}
      <div style={{ position: "absolute", top: 512, display: "flex", gap: 24 }}>
        {[...SERVICES, { label: "All of it", Icon: CheckCircle }].map((s, i) => {
          const st = ROW + i * 3;
          const isAll = i === 4;
          return (
            <div
              key={s.label}
              style={{
                opacity: tween(f, [st, st + 8], [0, 1]),
                translate: `0 ${tween(f, [st, st + 12], [50, 0], EASE_SPRING)}px`,
                scale: isAll ? `${1 + tween(f, [CLICK, CLICK + 4], [0, 0.08]) - tween(f, [CLICK + 4, CLICK + 10], [0, 0.08])}` : undefined,
              }}
            >
              <Pill {...s} size={0.82} width={300} active={isAll && f >= CLICK ? 1 : 0} />
            </div>
          );
        })}
      </div>

      {f > ROW + 6 ? <Cursor x={cx} y={cy} press={press} /> : null}
    </AbsoluteFill>
  );
};
