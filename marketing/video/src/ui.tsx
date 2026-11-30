import React from "react";
import { MARK_PATHS, MARK_VIEWBOX, WORDMARK_PATH, WORDMARK_VIEWBOX } from "./paths";
import { C, FONT } from "./theme";

export const Mark: React.FC<{ size: number; color?: string }> = ({ size, color = C.ink }) => (
  <svg viewBox={MARK_VIEWBOX} width={size} height={(size * 106.061) / 119.883} fill={color}>
    {MARK_PATHS.map((d) => (
      <path key={d} d={d} />
    ))}
  </svg>
);

export const Wordmark: React.FC<{ width: number; color?: string }> = ({ width, color = C.ink }) => (
  <svg viewBox={WORDMARK_VIEWBOX} width={width} height={(width * 40.153) / 87.888} fill={color}>
    <path d={WORDMARK_PATH} />
  </svg>
);

/** Three bouncing dots, like a "typing…" indicator. */
export const Dots: React.FC<{ frame: number; color?: string; size?: number }> = ({
  frame,
  color = C.inkMuted,
  size = 12,
}) => (
  <div style={{ display: "flex", gap: size * 0.7 }}>
    {[0, 1, 2].map((i) => {
      const t = ((frame - i * 4) % 24) / 24;
      const y = t > 0 && t < 0.5 ? -Math.sin(t * Math.PI * 2) * size * 0.6 : 0;
      return (
        <div
          key={i}
          style={{ width: size, height: size, borderRadius: size, background: color, translate: `0 ${y}px` }}
        />
      );
    })}
  </div>
);

/** Arrow pointer drawn as SVG. */
export const Cursor: React.FC<{ x: number; y: number; press: number }> = ({ x, y, press }) => (
  <svg
    width={46}
    height={46}
    viewBox="0 0 24 24"
    style={{ position: "absolute", left: x, top: y, scale: `${1 - press * 0.18}`, filter: "drop-shadow(0 6px 10px rgba(0,0,0,.25))" }}
  >
    <path d="M4 2l15 11.2-6.7 1 3.8 7.4-2.9 1.5-3.8-7.5L4 20z" fill={C.ink} stroke="white" strokeWidth={1.4} />
  </svg>
);

export const Spinner: React.FC<{ frame: number; size: number; color: string }> = ({ frame, size, color }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={{ rotate: `${frame * 14}deg` }}>
    <circle cx="12" cy="12" r="9" fill="none" stroke={color} strokeOpacity={0.25} strokeWidth={2.6} />
    <path d="M12 3a9 9 0 0 1 9 9" fill="none" stroke={color} strokeWidth={2.6} strokeLinecap="round" />
  </svg>
);

export const Label: React.FC<{ children: React.ReactNode; color?: string; style?: React.CSSProperties }> = ({
  children,
  color = C.inkMuted,
  style,
}) => (
  <div
    style={{
      fontFamily: FONT,
      fontSize: 26,
      fontWeight: 560,
      letterSpacing: "0.08em",
      textTransform: "uppercase",
      color,
      ...style,
    }}
  >
    {children}
  </div>
);
