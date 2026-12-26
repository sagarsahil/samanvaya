# Contributing to Samanvaya

Thank you for helping improve this learning map. Please read the [Code of Conduct](CODE_OF_CONDUCT.md) before you open an issue or pull request.

## Ways to contribute

- Report a site bug, such as a broken page, layout problem, or failed link.
- Suggest a content correction when a summary, date, name, or connection is unclear or inaccurate.
- Propose a focused improvement to the map, journeys, or reading links.
- Improve documentation, accessibility, or local setup.

Samanvaya is a curated English-first guide. It is not a verse-by-verse encyclopedia, and it does not host full copyrighted translations.

## Local setup

You need Node.js 22 or newer.

```bash
npm install
npm run dev
```

Open [http://localhost:43147](http://localhost:43147).

Before you open a pull request:

```bash
npm run lint
npm run build
```

## Content rules

- Write original educational English. Keep the Sanskrit or other original term visible where the site already does that.
- Do not paste modern copyrighted translations into the repo or the site.
- Prefer public-domain or clearly licensed sources for outbound full-text links. Name the translator, year, and source when you add a reading link.
- Keep photograph credits and licenses intact. New images need a source, credit, and license.
- Dates on this site are approximate scholarly ranges. If you change a date, say why.
- Traditions and historians do not always agree. A correction should make the map clearer without flattening real disagreements.

## Issues

Use the issue templates when you can:

- Site bug
- Content correction
- Feature request

Please do not report security vulnerabilities in a public issue. Follow [SECURITY.md](SECURITY.md).

## Pull requests

1. Fork the repository and create a branch from `main`.
2. Keep the change focused.
3. Fill in the pull request template.
4. For UI changes, include desktop and mobile screenshots or a short description of what you checked.
5. Confirm that `npm run lint` and `npm run build` succeed.

The live site updates only after a maintainer merges to `main` and the GitHub Pages workflow succeeds.

## License of contributions

By contributing, you agree that:

- Code contributions are licensed under the MIT License in [LICENSE](LICENSE).
- Original writing contributions are licensed under CC BY 4.0, as described in [LICENSE-CONTENT.md](LICENSE-CONTENT.md).
