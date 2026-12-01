# Marketing

Brand videos and GIFs for layothedeveloper.com. Nothing in this folder is part of the site:
it is excluded from TypeScript (`tsconfig.json`), ESLint (`eslint.config.mjs`) and Vercel uploads
(`.vercelignore`).

## Finished files

| File | What | Size |
| --- | --- | --- |
| `exports/layo-advert.mp4` | 23.5s advert, 1920×1080, music + sound effects | 4.4 MB |
| `exports/seasonal/layo-Christmas.{gif,mp4}` | Christmas loop, square (GIF 720px, MP4 1080px) | |
| `exports/seasonal/layo-NewYear.{gif,mp4}` | New Year loop (2026 → 2027), square | |
| `exports/seasonal/layo-NewMonthDec.{gif,mp4}` | Happy New Month, December: calendar flips Nov 30 → Dec 1, snow and lights | |
| `exports/seasonal/layo-*Story.{gif,mp4}` | Vertical 9:16 versions for Stories / Status | |

Use the MP4s on Instagram, WhatsApp and LinkedIn (sharper, smaller); the GIFs where a real GIF is needed.

## Advert storyboard

1. **Intro**: Reliable / Secure / Polished on midnight.
2. **Logo**: the 3D mark assembles (Blender render), then "Everything is possible."
3. **Services**: "What do you need built?" → Mobile app, Web app, Motion video, IT services → click "All of it".
4. **Brief**: tilted project card, "Start project" turns into a spinner.
5. **Status**: Matching your brief → Request approved → Launching.
6. **Proof**: wall of real projects, "7+ years shipping real products".
7. **CTA**: "Need it built? Let's talk." layothedeveloper.com · hello@layothedeveloper.com.

Project shots in `video/public/work/` are screenshots of the live sites (nunayonfoundation.org,
rcnmanchester.org, rcncumbria.uk, eventydecommunications.com, skillbasedcenter.com, eaalfbeauty.com),
the Download Manager's own screenshot, the Dashboard Toolkit banner (`T012code/advanced_wp`) and a
rendered card of the Advanced Blocker popup (`tools/blocker-card.cjs`).

## Editing and rendering (`video/`)

Remotion project. Colours, type and motion tokens in `src/theme.ts` mirror `src/app/globals.css`;
`src/paths.ts` is a copy of `src/components/brand/paths.ts`.

```bash
cd marketing/video
npm install
npm run dev              # Remotion Studio: preview and tweak every scene
npm run render:advert    # → out/layo-advert.mp4
npm run render:seasonal  # → out/<Composition>.mp4 for every seasonal loop
```

GIFs are made from the MP4s with an optimised palette:

```bash
ffmpeg -i out/Christmas.mp4 -vf "fps=20,scale=720:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=200:stats_mode=diff[p];[b][p]paletteuse=dither=sierra2_4a:diff_mode=rectangle" -loop 0 layo-Christmas.gif
```

(use `scale=540:-1` for the Story versions).

## 3D mark (`blender/`)

`mark_shot.py` builds the mark from `mark.svg` in Blender (extruded, bevelled, glossy white bars and
a lime square, same fly-in timing as the site preloader) and renders 96 transparent frames with
Cycles. It runs headless through the `bpy` module (`pip install bpy`, Python 3.13):

```bash
cd marketing/blender
python3 mark_shot.py ../video/public/mark 1 96 24   # out_dir, first, last frame, samples
# then convert to WebP (what the video uses):
python3 -c "from PIL import Image; import glob; [Image.open(p).save(p[:-4]+'.webp', quality=90, method=6) for p in glob.glob('../video/public/mark/*.png')]"
rm ../video/public/mark/*.png
```

`music.py` synthesises the music bed (`python3 music.py out.wav`, then convert to `music.mp3`).
