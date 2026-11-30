import { Audio } from "@remotion/media";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import React from "react";
import { AbsoluteFill, interpolate, Sequence, staticFile } from "remotion";
import { Brief } from "./scenes/Brief";
import { Cta } from "./scenes/Cta";
import { Intro } from "./scenes/Intro";
import { Logo } from "./scenes/Logo";
import { Proof } from "./scenes/Proof";
import { Services } from "./scenes/Services";
import { Status } from "./scenes/Status";

export const SCENES = { intro: 80, logo: 96, services: 150, brief: 105, status: 132, proof: 95, cta: 120 };
export const T = 12; // transition length
export const ADVERT_DURATION = Object.values(SCENES).reduce((a, b) => a + b, 0) - T * 6;

// Absolute start frame of each scene, for sound placement.
const starts = (() => {
  const out: Record<string, number> = {};
  let t = 0;
  for (const [k, d] of Object.entries(SCENES)) {
    out[k] = t;
    t += d - T;
  }
  return out;
})();

const Sfx: React.FC<{ at: number; src: string; volume?: number }> = ({ at, src, volume = 0.5 }) => (
  <Sequence from={Math.max(0, Math.round(at))} layout="none">
    <Audio src={staticFile(`sfx/${src}.wav`)} volume={volume} />
  </Sequence>
);

const timing = linearTiming({ durationInFrames: T });

export const Advert: React.FC = () => (
  <AbsoluteFill>
    <TransitionSeries>
      <TransitionSeries.Sequence name="Intro" durationInFrames={SCENES.intro}>
        <Intro />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-left" })} timing={timing} />
      <TransitionSeries.Sequence name="Logo" durationInFrames={SCENES.logo}>
        <Logo />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={timing} />
      <TransitionSeries.Sequence name="Services" durationInFrames={SCENES.services}>
        <Services />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={timing} />
      <TransitionSeries.Sequence name="Brief" durationInFrames={SCENES.brief}>
        <Brief />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={timing} />
      <TransitionSeries.Sequence name="Status" durationInFrames={SCENES.status}>
        <Status />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={timing} />
      <TransitionSeries.Sequence name="Proof" durationInFrames={SCENES.proof}>
        <Proof />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={timing} />
      <TransitionSeries.Sequence name="CTA" durationInFrames={SCENES.cta}>
        <Cta />
      </TransitionSeries.Sequence>
    </TransitionSeries>

    {/* music bed */}
    <Audio
      src={staticFile("music.mp3")}
      volume={(f) =>
        interpolate(f, [0, 10, ADVERT_DURATION - 30, ADVERT_DURATION], [0, 0.95, 0.95, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      }
    />

    {/* transitions */}
    {["logo", "services", "brief", "status", "proof", "cta"].map((k) => (
      <Sfx key={k} at={starts[k] - 2} src="whoosh" volume={0.35} />
    ))}
    {/* intro value words */}
    {[0, 22, 44].map((t) => (
      <Sfx key={t} at={t + 2} src="switch" volume={0.25} />
    ))}
    {/* service pills */}
    {[0, 1, 2, 3].map((i) => (
      <Sfx key={i} at={starts.services + 18 + i * 20} src="switch" volume={0.3} />
    ))}
    <Sfx at={starts.services + 132} src="mouse-click" volume={0.7} />
    <Sfx at={starts.brief + 66} src="mouse-click" volume={0.7} />
    <Sfx at={starts.status + 44 + 6} src="ding" volume={0.35} />
  </AbsoluteFill>
);
