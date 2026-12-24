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
| `npm test` | Tests the client of the AI Creator API |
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

## Demo

The demo form calls [ai-creator-api](https://github.com/otto616/ai-creator-api), a FastAPI service hosted on Render.

It is hidden for now, because the Hugging Face account behind the API has no credits. To show it, set `demoEnabled` to `true` in `src/i18n/site.ts`.

## Licenses

The typeface is Schibsted Grotesk, under the SIL Open Font License (`cv/fonts/OFL.txt`).
