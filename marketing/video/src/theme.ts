import { loadFont } from "@remotion/fonts";
import { Easing, interpolate, staticFile } from "remotion";

// Tokens lifted from portfolio_site/src/app/globals.css
export const C = {
  paper: "oklch(98.4% 0.006 250)",
  surface: "oklch(95.6% 0.016 250)",
  surfaceStrong: "oklch(91.8% 0.028 252)",
  card: "oklch(100% 0 0)",
  ink: "oklch(22% 0.045 266)",
  inkMuted: "oklch(48% 0.03 262)",
  rule: "oklch(22% 0.045 266 / 0.1)",
  accent: "oklch(55.5% 0.215 263)",
  accentStrong: "oklch(47% 0.22 265)",
  accentSoft: "oklch(93.5% 0.038 255)",
  sky: "oklch(83% 0.1 232)",
  pop: "oklch(89% 0.19 125)",
  success: "oklch(55% 0.13 155)",
  night: "oklch(16.5% 0.03 266)",
  nightSurface: "oklch(25% 0.065 266)",
  nightInk: "oklch(96% 0.01 250)",
  nightMuted: "oklch(78% 0.035 255)",
};

export const SHADOW_CARD =
  "0 2px 4px oklch(22% 0.045 266 / 0.06), 0 28px 70px -24px oklch(40% 0.12 262 / 0.35)";
export const SHADOW_FLOAT =
  "0 4px 10px oklch(22% 0.045 266 / 0.08), 0 50px 120px -40px oklch(45% 0.16 262 / 0.5)";

export const FONT = "Archivo";

loadFont({ family: FONT, url: staticFile("archivo-latin.woff2"), weight: "100 900" });
loadFont({ family: FONT, url: staticFile("archivo-latin-ext.woff2"), weight: "100 900" });

export const display: React.CSSProperties = {
  fontFamily: FONT,
  fontStretch: "112%",
  fontWeight: 640,
  letterSpacing: "-0.035em",
  lineHeight: 1.02,
};

export const EASE_OUT = Easing.bezier(0.22, 1, 0.36, 1);
export const EASE_IN_OUT = Easing.bezier(0.65, 0, 0.35, 1);
export const EASE_SPRING = Easing.bezier(0.34, 1.4, 0.64, 1);

/** Clamped interpolate with the site's ease-out by default. */
export const tween = (
  frame: number,
  input: [number, number],
  output: [number, number],
  easing: (t: number) => number = EASE_OUT,
) =>
  interpolate(frame, input, output, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
  });

/** In-hold-out envelope: 0 → 1 over [a,b], 1 → 0 over [c,d]. */
export const envelope = (frame: number, a: number, b: number, c: number, d: number) =>
  Math.min(tween(frame, [a, b], [0, 1]), tween(frame, [c, d], [1, 0], EASE_IN_OUT));
