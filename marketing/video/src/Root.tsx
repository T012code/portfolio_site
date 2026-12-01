import React from "react";
import { Composition, Folder } from "remotion";
import { Advert, ADVERT_DURATION, SCENES } from "./Advert";
import { Christmas } from "./gifs/Christmas";
import { NewMonth } from "./gifs/NewMonth";
import { NewYear } from "./gifs/NewYear";
import { Brief } from "./scenes/Brief";
import { Cta } from "./scenes/Cta";
import { Intro } from "./scenes/Intro";
import { Logo } from "./scenes/Logo";
import { Proof } from "./scenes/Proof";
import { Services } from "./scenes/Services";
import { Status } from "./scenes/Status";

const base = { width: 1920, height: 1080, fps: 30 } as const;

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="LayoAdvert" component={Advert} durationInFrames={ADVERT_DURATION} {...base} />
    <Folder name="Seasonal">
      <Composition id="Christmas" component={Christmas} durationInFrames={150} width={1080} height={1080} fps={30} />
      <Composition id="NewYear" component={NewYear} durationInFrames={180} width={1080} height={1080} fps={30} />
      <Composition id="ChristmasStory" component={Christmas} durationInFrames={150} width={1080} height={1920} fps={30} />
      <Composition id="NewMonthDec" component={NewMonth} durationInFrames={180} width={1080} height={1080} fps={30} />
      <Composition id="NewMonthDecStory" component={NewMonth} durationInFrames={180} width={1080} height={1920} fps={30} />
      <Composition id="NewYearStory" component={NewYear} durationInFrames={180} width={1080} height={1920} fps={30} />
    </Folder>
    <Folder name="Scenes">
      <Composition id="Intro" component={Intro} durationInFrames={SCENES.intro} {...base} />
      <Composition id="Logo" component={Logo} durationInFrames={SCENES.logo} {...base} />
      <Composition id="Services" component={Services} durationInFrames={SCENES.services} {...base} />
      <Composition id="Brief" component={Brief} durationInFrames={SCENES.brief} {...base} />
      <Composition id="Status" component={Status} durationInFrames={SCENES.status} {...base} />
      <Composition id="Proof" component={Proof} durationInFrames={SCENES.proof} {...base} />
      <Composition id="CTA" component={Cta} durationInFrames={SCENES.cta} {...base} />
    </Folder>
  </>
);
