# Samanvaya

Indian Philosophy, connected across centuries.

Samanvaya is an English-first learning map of Indian philosophical writings: the Vedas, Upanishads, epics, Bhagavad Gita, Puranas, and darshanas. Each page keeps the original term, a transliteration, and a plain-English explanation, then shows how later texts pick the idea up.

Live site:

[https://sagarsahil.github.io/samanvaya/](https://sagarsahil.github.io/samanvaya/)

## Work locally, then push

The live site updates only when `main` is pushed to GitHub. Local edits stay on this machine until you push.

```bash
npm install
npm run dev
```

Open [http://localhost:43147](http://localhost:43147).

When the local site looks right:

```bash
git add .
git commit -m "Describe the change"
git push origin main
```

That push starts the **Deploy GitHub Pages** workflow. After the workflow succeeds, [the live site](https://sagarsahil.github.io/samanvaya/) shows the new version.

You need Node.js 22 or newer.

To build the static site:

```bash
npm run build
```

The export lands in `out/`. Preview it with:

```bash
npm run preview
```

GitHub Pages builds with `GITHUB_PAGES=true`, which sets the site base path to `/samanvaya`.

## GitHub Pages setup

The public GitHub repo is [sagarsahil/samanvaya](https://github.com/sagarsahil/samanvaya). Pages is already set to deploy from GitHub Actions. A push to `main` is enough for later updates.

## What this is

This is a curated set of writings, not a complete verse-by-verse translation. Summaries are original educational writing. Dates are approximate scholarly ranges. Traditions and historians do not always agree.

Background photographs are from Wikimedia Commons. Public-domain images are used as such. Creative Commons images are credited on the About page.

A companion daily Gita reader lives at [gitaverseofday.com](https://www.gitaverseofday.com).
