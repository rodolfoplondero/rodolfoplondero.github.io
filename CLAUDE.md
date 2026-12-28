# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

A single-page personal landing page (résumé + portfolio) for Rodolfo Londero, built with React + Vite and deployed to GitHub Pages. There is no backend — it's a static site.

## Commands

```bash
npm install       # install dependencies
npm run dev       # start the Vite dev server
npm run build     # production build to dist/
npm run preview   # serve the production build locally
npm run lint      # eslint .
npm run format    # prettier --write . (format:check only checks)
npm test          # vitest run
```

Run lint, `format:check` and tests before pushing: CI fails on any of them, ESLint warnings included. Articles, other Markdown and SVGs are outside Prettier (`.prettierignore`).

**Tests** live in `tests/` and run in Node, without a DOM. They cover what the build does not catch: both content files keeping the same shape, article parsing, the prerendered pages, the read counter, the rating and the redirect script in `index.html`.

## Architecture

**Content lives in `src/content/`, one file per language.** `en.js` (the default) and `pt-BR.js` hold every translated string: `about`, `skills`, `projects`, `experience`, `education`, `certifications`, section labels and UI text. The two files must keep the same shape, so any content change goes in both. `src/data.js` holds only language-independent data (contacts, links, dates). Section components read content through `useLanguage()` and hold no copy of their own.

**One URL and one prerendered HTML file per language.** English is `/`, Portuguese is `/pt-br/`, and the path alone decides the language (`src/language.js`). An inline script in `index.html` redirects old `?lang=` links and returning visitors who chose Portuguese; the browser language is ignored on purpose. Section ids stay the same in every language so shared anchors keep working.

**Prerendering.** `npm run build` runs the client build, an SSR build of `src/entry-server.jsx`, then `scripts/prerender.js`, which fills `#root` and the `<head>` tags from `src/seo.js` and writes the sitemap. `src/main.jsx` hydrates that HTML. So the first render must be the same at build time and in the browser: never read `window`, `localStorage` or the current time while rendering. Use an effect, or `useMounted`.

**Articles.** Markdown in `articles/<folder>/<en|pt-BR>.md`, rules in `articles/README.md`. `scripts/articles.js` parses them; `src/entry-server.jsx` renders each page to static HTML that loads the stylesheet and, instead of the app, only five inlined scripts, `src/article-motion.js` (plays the figures), `src/article-engagement.js` (counts and star rating), `src/article-comments.js` (loads giscus), `src/article-calculator.js` (the calculator that replaces `<!-- rpa-calculator -->` in an article) and `src/article-classifier.js` (the questions that replace `<!-- exception-classifier -->`), so nothing in `ArticleShell`, `ArticlePage` or `ArticlesIndex` can depend on state or effects. The app gets only their metadata, through the `virtual:articles` module (`scripts/vite-articles.js`), which also serves the pages in `npm run dev`. Drafts appear only in dev. The home section and its nav entry are hidden while a language has no published article.

**Views, reads and ratings.** All three are GoatCounter counts, and `analytics.goatCounterCode` in `src/data.js` turns them on; while it is empty the pages have no counter and no rating. `src/seo.js` adds the script to every page. A read is the event `read<path>`, sent once the end of the text was on screen and the page was visible for 30 seconds. A rating is one of five events, `rating-<1 to 5><path>`, and the page computes the average from their counts; the browser remembers the vote in `localStorage`. Counts belong to an address, so changing an article's `slug` starts them from zero. The read count is hidden from visitors: opening an article with `?reads=on` shows it in that browser until `?reads=off`. It is out of sight, not secret, since GoatCounter's counter address is public. GoatCounter's site total includes events, so do not show it as views.

**Comments.** GitHub Discussions shown by giscus, set up by `comments` in `src/data.js`; while `categoryId` is empty the articles have none. The discussion is found by `articles/<folder>`, so both languages share it, and renaming the folder loses it. The iframe's colors are in `public/giscus-light.css` and `public/giscus-dark.css`, which repeat the tokens of `src/index.css`. giscus loads them from the published site, so a change shows only after the deploy.

**Single page, section-per-component.** `src/App.jsx` composes the page top to bottom: `Navbar`, `Hero`, `About`, `Skills`, `Resume`, `Articles`, `Projects`, `Analytics`, `Contact`, `Footer`. Each section component renders a `<section id="...">` whose `id` must match the corresponding entry in `sections` in both content files — the navbar's scroll-spy (`IntersectionObserver` over those same ids) and the smooth-scroll anchors both depend on that match.

**Scroll-reveal animation pattern.** `src/hooks/useInView.js` wraps `IntersectionObserver` in a hook; `src/components/Reveal.jsx` is a thin wrapper (`<Reveal as="h2" delay={100}>`) that applies the `reveal`/`is-visible` CSS classes once its target scrolls into view. Section components wrap their content in `<Reveal>` rather than reimplementing observer logic. All motion (this and the hero's entrance) is neutralized globally under `@media (prefers-reduced-motion: reduce)` in `src/index.css` — new animations should be added as CSS so they're covered by that same block, not as JS-driven motion that bypasses it.

**Brand and theming.** The site follows the RPL brand (design system "RPL Brand System", v2). `src/index.css` defines the tokens on `:root`, overridden by `prefers-color-scheme` and by the toggle's `data-theme`; `.hero` takes the dark set in both themes, because the cover is always navy. Components use `var(--color-*)`, never a hard-coded color. Rules that are easy to break: blue is the only accent and stays near 5% of the area; blue text uses `--color-link`, not `--color-accent`, which fails contrast on navy; the triangle motif appears once per page, opposite the text; fonts are Inter and JetBrains Mono only. The logo is `src/components/Symbol.jsx`, with the official outlines: do not redraw it, recolor it or set the wordmark as text.

**Motion.** The process flow and the animations (typed role, motif, chips, hover lifts) are part of the site on purpose: keep them. The page reserves `--flow-lane` for the flow so it never covers content.

**Icons are hand-rolled, not a library.** `src/icons.jsx` exports all SVG icon components used across the site (brand marks for GitHub/LinkedIn, plus a small set of line icons). There's no icon package dependency — add new icons here in the same style (24x24 viewBox, `currentColor`) rather than pulling in a library.

**GitHub Pages base path.** The repo is named `rodolfoplondero.github.io`, so GitHub treats it as a *user* Pages site served from the domain root (`https://rodolfoplondero.github.io/`) rather than a project subpath — `vite.config.js` has no `base` override. Assets are still referenced relative to `import.meta.env.BASE_URL` rather than hard-coded absolute paths, so the site would keep working unmodified if the repo were ever renamed back to a project-page name.

**Deployment.** `.github/workflows/deploy.yml` builds and publishes to GitHub Pages via `actions/deploy-pages` on push to `master` (or manual `workflow_dispatch`). The repo's Pages source **must** be set to "GitHub Actions" in Settings → Pages — if it's left on the legacy "Deploy from a branch" setting, GitHub's built-in branch-based Pages build also fires on the same push and races with this workflow, non-deterministically serving the raw unbuilt `index.html` instead of the compiled app.

**CI.** `.github/workflows/ci.yml` runs lint, Prettier, tests and the build on every pull request. `deploy.yml` calls it on `master` and publishes only if it passes. `.github/workflows/security.yml` runs `npm audit` (fails from high severity up) and CodeQL on pull requests, on `master` and every Monday; the deploy does not wait for it.

**ESLint flat config gotcha.** `eslint.config.js` includes `eslint-plugin-react`'s recommended rules (not just `react-hooks`/`react-refresh`) specifically because plain `no-unused-vars` does not recognize a component as "used" when it only appears as a JSX tag (`<Foo />`) — without `eslint-plugin-react`, every imported component gets flagged as unused. `dist` is excluded from linting.
