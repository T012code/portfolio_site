import { GlobeHemisphereWest } from "@phosphor-icons/react/dist/ssr";
import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { C, display, EASE_SPRING, FONT, SHADOW_CARD, tween } from "../theme";

// Project shots: portfolio_site/public/images/work, plus Nunayon Foundation (live site)
// Layò Dashboard Toolkit (advanced_wp), Layó's Download Manager and Layo's Advanced Blocker (blocker_extenion).
const WORK = [
  "download-manager",
  "nunayon-foundation",
  "dashboard-toolkit",
  "rcn-manchester",
  "advanced-blocker",
  "eventyde-communications",
  "american-skill-based-center",
  "rcn-cumbria",
  "eaalf-beauty",
];

export const Proof: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: C.surface, perspective: 2200, overflow: "hidden" }}>
      {/* tilted wall of real projects */}
      <div
        style={{
          position: "absolute",
          left: 1010,
          top: -40,
          display: "grid",
          gridTemplateColumns: "repeat(2, 430px)",
          gap: 28,
          rotate: "x 18deg",
          transformOrigin: "50% 50%",
          translate: `0 ${tween(f, [0, 100], [80, -420], (t) => t)}px`,
        }}
      >
        {WORK.map((w, i) => (
          <div
            key={w}
            style={{
              height: 275,
              borderRadius: 24,
              overflow: "hidden",
              background: C.card,
              boxShadow: SHADOW_CARD,
              opacity: tween(f, [i * 2, i * 2 + 10], [0, 1]),
              translate: `0 ${tween(f, [i * 2, i * 2 + 18], [160, 0], EASE_SPRING)}px`,
              rotate: `z ${i % 2 ? 2 : -2}deg`,
            }}
          >
            <Img src={staticFile(`work/${w}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }} />
          </div>
        ))}
      </div>

      {/* copy */}
      <AbsoluteFill
        style={{
          background: `linear-gradient(90deg, ${C.surface} 47%, transparent 53%)`,
        }}
      />
      <div style={{ position: "absolute", left: 120, top: 300 }}>
        <div
          style={{
            ...display,
            fontSize: 150,
            color: C.ink,
            opacity: tween(f, [4, 14], [0, 1]),
            translate: `${tween(f, [4, 20], [-40, 0])}px 0`,
          }}
        >
          7+ years
        </div>
        <div
          style={{
            ...display,
            fontSize: 72,
            color: C.accent,
            marginTop: 8,
            opacity: tween(f, [10, 20], [0, 1]),
            translate: `${tween(f, [10, 26], [-40, 0])}px 0`,
          }}
        >
          shipping real products
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            marginTop: 40,
            fontFamily: FONT,
            fontSize: 40,
            color: C.inkMuted,
            opacity: tween(f, [18, 28], [0, 1]),
          }}
        >
          <GlobeHemisphereWest size={48} weight="duotone" color={C.accent} />
          Lagos, working worldwide
        </div>
      </div>
    </AbsoluteFill>
  );
};
