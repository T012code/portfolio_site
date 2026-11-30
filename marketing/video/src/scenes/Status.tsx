import { CheckCircle, MagnifyingGlass, RocketLaunch } from "@phosphor-icons/react/dist/ssr";
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C, display, EASE_IN_OUT, EASE_SPRING, envelope, FONT, SHADOW_FLOAT, tween } from "../theme";

export const STATUS_BEAT = 44;

const Card: React.FC<{ children: React.ReactNode; o: number; s: number }> = ({ children, o, s }) => (
  <div
    style={{
      position: "absolute",
      width: 1240,
      padding: "56px 70px 60px",
      borderRadius: 36,
      background: C.card,
      boxShadow: SHADOW_FLOAT,
      border: `1px solid ${C.rule}`,
      opacity: o,
      scale: `${s}`,
      filter: `blur(${(1 - o) * 12}px)`,
    }}
  >
    {children}
  </div>
);

const Title: React.FC<{ t: string; sub: string; icon: React.ReactNode }> = ({ t, sub, icon }) => (
  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
    <div>
      <div style={{ ...display, fontSize: 84, color: C.ink, whiteSpace: "nowrap" }}>{t}</div>
      <div style={{ fontFamily: FONT, fontSize: 38, color: C.inkMuted, marginTop: 14 }}>{sub}</div>
    </div>
    {icon}
  </div>
);

const Bar: React.FC<{ p: number; color: string }> = ({ p, color }) => (
  <div style={{ marginTop: 44, height: 14, borderRadius: 14, background: C.surfaceStrong, overflow: "hidden" }}>
    <div style={{ height: "100%", width: `${p * 100}%`, borderRadius: 14, background: color }} />
  </div>
);

export const Status: React.FC = () => {
  const f = useCurrentFrame();
  const b = STATUS_BEAT;
  const card = (i: number) => {
    const s = i * b;
    const last = i === 2;
    return {
      o: envelope(f, s, s + 8, last ? 999 : s + b - 4, last ? 1000 : s + b + 2),
      s: tween(f, [s, s + 12], [0.88, 1], EASE_SPRING),
    };
  };

  return (
    <AbsoluteFill style={{ background: C.paper, alignItems: "center", justifyContent: "center" }}>
      <Card {...card(0)}>
        <Title
          t="Matching your brief"
          sub="Picking the right stack"
          icon={<MagnifyingGlass size={110} weight="duotone" color={C.accent} style={{ rotate: `${Math.sin(f / 5) * 12}deg` }} />}
        />
        <Bar p={tween(f, [4, b], [0.05, 0.72], EASE_IN_OUT)} color={C.accent} />
      </Card>

      <Card {...card(1)}>
        <Title
          t="Request approved"
          sub="Layò is on it"
          icon={
            <CheckCircle
              size={120}
              weight="fill"
              color={C.success}
              style={{ scale: `${tween(f, [b + 6, b + 16], [0, 1], EASE_SPRING)}` }}
            />
          }
        />
        <Bar p={tween(f, [b, b + 18], [0.72, 1], EASE_IN_OUT)} color={C.pop} />
      </Card>

      <Card {...card(2)}>
        <div style={{ display: "flex", alignItems: "center", gap: 40 }}>
          <div
            style={{
              display: "flex",
              translate: `${tween(f, [2 * b, 2 * b + 20], [-260, 0], EASE_SPRING)}px ${Math.sin(f / 3) * 3}px`,
              opacity: tween(f, [2 * b, 2 * b + 8], [0, 1]),
            }}
          >
            <RocketLaunch size={130} weight="duotone" color={C.accent} />
          </div>
          <div>
            <div style={{ ...display, fontSize: 84, color: C.ink }}>Launching</div>
            <div style={{ fontFamily: FONT, fontSize: 38, color: C.inkMuted, marginTop: 14 }}>
              On time, built to last
            </div>
          </div>
        </div>
      </Card>
    </AbsoluteFill>
  );
};
