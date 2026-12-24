# otto616.github.io

Portfolio of Otto Biel Ródenas, in English, Catalan and Spanish. Built with [Astro](https://astro.build) and published on GitHub Pages at <https://otto616.github.io>.

## Run it

Needs Node 22.12 or later.

```sh
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run build` | Builds the site into `dist/` |
| `npm test` | Tests the logic behind the SAT solver and the watch |
| `npm run check` | Checks the types |
| `npm run check:links` | Checks the internal links of the built site |
| `npm run cv` | Compiles the three CVs into `public/` |

## Change the content

All the text lives in `src/i18n/`: one file per language (`en.ts`, `ca.ts`, `es.ts`), with links and email in `site.ts`. The type check fails if a language misses a text.

The CVs are in `cv/`, one LaTeX file per language with a shared style in `cv.cls`. They need XeLaTeX, and the build fails if a CV does not fit on one page. On Ubuntu:

```sh
sudo apt install texlive-xetex texlive-latex-extra
```

## Publish

Every push to `main` runs the checks and deploys the site. Pull requests only run the checks.

## Interactive pieces

Everything runs in the browser, without a framework. `src/scripts/page.ts` starts each piece, and each one stops while it is off screen.

| Piece | Code | Data |
| --- | --- | --- |
| Portrait and greeting made of dots | `dots.ts` (WebGL) | `src/data/portrait.json`, made by `scripts/build-portrait.py` |
| Solar map of WattPerWeather | `solar-map.ts` | `src/data/solar.json`, made by `scripts/build-map.py` |
| Watch of the voice agents | `watch.ts`, `reminder-dialog.ts` | The rules and messages of the original agent |
| SAT solver | `sat-board.ts`, `walksat.ts` | Random problems |

To use another photo, replace `src/assets/otto.jpg` and run `scripts/build-portrait.py`. It needs `opencv-python-headless` and `numpy`, and the outline of the shoulders in the script has to be drawn again.

Projects and the tools they use are in `src/data/projects.ts` and `src/data/stack.ts`.

## Licenses

- Special Gothic and Special Gothic Expanded One, on the site: SIL Open Font License.
- Source Sans 3, in the CVs: SIL Open Font License (`cv/fonts/LICENSE.md`).
- Technology icons: [Devicon](https://devicon.dev) and, for Claude, Grok Bot and Gemini, [Lobe Icons](https://github.com/lobehub/lobe-icons), both MIT. The logos belong to their owners.
- Interface icons: [Lucide](https://lucide.dev), ISC.
- Solar self-consumption figures and county boundaries: open data of the Generalitat de Catalunya (ICAEN for the figures).
