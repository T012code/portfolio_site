import { Lightning, Stack } from "@phosphor-icons/react/dist/ssr";
import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { C, display, EASE_IN_OUT, EASE_SPRING, FONT, SHADOW_FLOAT, tween } from "../theme";
import { Cursor, Mark, Spinner } from "../ui";

const Field: React.FC<{ Icon: typeof Stack; k: string; v: string; o: number }> = ({ Icon, k, v, o }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      gap: 18,
      padding: "18px 24px",
      background: C.surface,
      borderRadius: 16,
      width: 560,
      opacity: o,
      translate: `${(1 - o) * -30}px 0`,
    }}
  >
    <Icon size={38} weight="duotone" color={C.accent} />
    <div style={{ fontFamily: FONT }}>
      <div style={{ fontSize: 20, color: C.inkMuted, fontWeight: 500 }}>{k}</div>
      <div style={{ fontSize: 30, color: C.ink, fontWeight: 600 }}>{v}</div>
    </div>
  </div>
);

export const Brief: React.FC = () => {
  const f = useCurrentFrame();
  const CLICK = 66;
  const press = tween(f, [CLICK - 2, CLICK], [0, 1]) - tween(f, [CLICK + 1, CLICK + 5], [0, 1]);
  const loading = f >= CLICK;

  return (
    <AbsoluteFill style={{ background: C.paper, alignItems: "center", justifyContent: "center", perspective: 2000 }}>
      <div
        style={{
          width: 1340,
          height: 760,
          borderRadius: 36,
          background: C.card,
          boxShadow: SHADOW_FLOAT,
          border: `1px solid ${C.rule}`,
          position: "relative",
          overflow: "hidden",
          transformStyle: "preserve-3d",
          rotate: `y ${tween(f, [0, 110], [-24, -7], EASE_IN_OUT)}deg`,
          translate: `0 ${tween(f, [0, 16], [120, 0], EASE_SPRING)}px`,
          opacity: tween(f, [0, 8], [0, 1]),
          scale: `${tween(f, [0, 110], [0.9, 1])}`,
        }}
      >
        {/* header */}
        <div style={{ position: "absolute", left: 60, top: 50, display: "flex", alignItems: "center", gap: 14 }}>
          <Mark size={34} color={C.accent} />
          <span style={{ fontFamily: FONT, fontSize: 24, color: C.inkMuted, fontWeight: 600 }}>layothedeveloper.com</span>
        </div>
        <div style={{ position: "absolute", left: 60, top: 130 }}>
          <div style={{ ...display, fontSize: 84, color: C.ink }}>Your project</div>
          <div style={{ fontFamily: FONT, fontSize: 32, color: C.inkMuted, marginTop: 12 }}>
            Built end to end by Layò
          </div>
        </div>
        <div style={{ position: "absolute", left: 60, top: 330, display: "flex", flexDirection: "column", gap: 16 }}>
          <Field Icon={Stack} k="Scope" v="Mobile · Web · Motion · IT" o={tween(f, [10, 22], [0, 1])} />
          <Field Icon={Lightning} k="Process" v="Design → Build → Launch" o={tween(f, [16, 28], [0, 1])} />
        </div>

        {/* devices with real project shots */}
        <div
          style={{
            position: "absolute",
            right: -40,
            top: 150,
            width: 620,
            height: 390,
            borderRadius: 20,
            border: `12px solid ${C.ink}`,
            overflow: "hidden",
            boxShadow: SHADOW_FLOAT,
            translate: `${tween(f, [6, 26], [200, 0], EASE_SPRING)}px 0`,
          }}
        >
          <Img src={staticFile("work/nunayon-foundation.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
        <div
          style={{
            position: "absolute",
            right: 470,
            top: 300,
            width: 190,
            height: 380,
            borderRadius: 34,
            border: `10px solid ${C.ink}`,
            overflow: "hidden",
            boxShadow: SHADOW_FLOAT,
            translate: `0 ${tween(f, [12, 30], [300, 0], EASE_SPRING)}px`,
          }}
        >
          <Img src={staticFile("work/eaalf-beauty.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 60%" }} />
        </div>

        {/* CTA button → spinner */}
        <div
          style={{
            position: "absolute",
            left: 60,
            right: 60,
            bottom: 50,
            height: 110,
            borderRadius: 999,
            background: loading ? C.accent : C.ink,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: FONT,
            fontWeight: 620,
            fontSize: 44,
            color: C.nightInk,
            scale: `${1 - press * 0.03}`,
            opacity: tween(f, [20, 30], [0, 1]),
          }}
        >
          {loading ? <Spinner frame={f} size={60} color={C.nightInk} /> : "Start project"}
        </div>
      </div>

      {f > 30 && f < CLICK + 20 ? (
        <Cursor
          x={tween(f, [30, CLICK - 2], [1500, 980], EASE_IN_OUT)}
          y={tween(f, [30, CLICK - 2], [1080, 850], EASE_IN_OUT)}
          press={press}
        />
      ) : null}
    </AbsoluteFill>
  );
};
