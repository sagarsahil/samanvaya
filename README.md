# Samanvaya

Indian thought, connected across centuries.

Samanvaya is an English-first learning map of Indian philosophical writings: the Vedas, Upanishads, epics, Bhagavad Gita, Puranas, and darshanas. Each page keeps the original term, a transliteration, and a plain-English explanation, then shows how later texts pick the idea up.

Live site:

[https://sagarsahil.github.io/samanvaya/](https://sagarsahil.github.io/samanvaya/)

## Run locally

You need Node.js 22 or newer.

```bash
npm install
npm run dev
```

Open [http://localhost:43147](http://localhost:43147).

To build the static site:

```bash
npm run build
```

The export lands in `out/`. Preview it with:

```bash
npm run preview
```

GitHub Pages builds with `GITHUB_PAGES=true`, which sets the site base path to `/samanvaya`.

## Publish to GitHub Pages

The public GitHub repo is [sagarsahil/samanvaya](https://github.com/sagarsahil/samanvaya).

1. Push `main`.
2. In [Settings → Pages](https://github.com/sagarsahil/samanvaya/settings/pages), set **Source** to **GitHub Actions**.
3. If the first deploy fails with 404, re-run the **Deploy GitHub Pages** workflow after Pages is enabled.

## What this is

This is a curated canon, not a complete verse-by-verse translation. Summaries are original educational writing. Dates are approximate scholarly ranges. Traditions and historians do not always agree.

A companion daily Gita reader lives at [gitaverseofday.com](https://www.gitaverseofday.com).
