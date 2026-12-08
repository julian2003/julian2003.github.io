# Julian Masciarelli — 3D portfolio

Next.js site, exported as static files.

## Run it locally

```
npm install
npm run dev
```

Then open http://localhost:3000.

## Edit content

All text, projects and image lists live in `lib/data.ts`. Images go in `public/assets/`.
To add a project, add an entry to `projects` with its `section` id and its images; its page is created on the next build.

## Build

```
npm run build
```

This writes the finished site to `out/`. The `postbuild` step (`scripts/flatten-prefetch.mjs`) copies Next.js prefetch files to the names the browser requests, so link prefetching works on any static host.

If the site is served from a subfolder (for example a GitHub Pages project site at `/portfolio`), build with `NEXT_PUBLIC_BASE_PATH=/portfolio`.
Set `NEXT_PUBLIC_SITE_URL` to the live address so link previews show the full image URL.

## Publish

```
npm run deploy
```

Builds the site and pushes `out/` to the `gh-pages` branch. GitHub Pages serves that branch at https://julian2003.github.io/ (repo Settings > Pages > Deploy from a branch: gh-pages, root). Run it from your own terminal so git can use your GitHub sign-in (in PowerShell, type `npm.cmd run deploy` if `npm` is blocked by the script policy). The site updates about a minute later.

## Pages

- `/` home: featured F1 build, services, styles, contact
- `/[section]` one page per style: hard-surface, environments, characters, product
- `/[section]/[project]` one page per project, e.g. `/hard-surface/f1`
