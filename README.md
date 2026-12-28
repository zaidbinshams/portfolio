# Portfolio

this took an embarrassing amount of time to build

**[zaidbinshams.pages.dev](https://zaidbinshams.pages.dev)**

A plain page that someone went over with a red pen.

- Hover over a project and the whole page takes its colours. Open it and a pen circles its name.
- Pull the light bulb for dark mode. Until you do, it follows your device.
- On wide screens, someone got bored and drew in the margins.
- Skills I'm still learning are written in between the ones I know.

## Built with

React, Vite and plain CSS. The contact form uses [Formspree](https://formspree.io), and the fonts are Rubik and
Reenie Beanie. Hosted on Cloudflare Pages, which publishes every push to `main`.

## Where things are

| To change | Go to |
| --- | --- |
| Any text or link | [`src/content.js`](src/content.js) |
| A project's colours | [`src/projectColors.js`](src/projectColors.js) |
| A project's screenshot | [`public/projects/`](public/projects), 1280 x 800 WebP, named after the project's `id` |
| The scribbles beside the page | [`src/doodles.js`](src/doodles.js), and `doodleWords` in `src/content.js` |
| The page's own colours | the top of [`src/index.css`](src/index.css) |

## Run it locally

```bash
npm install
npm run dev
```
