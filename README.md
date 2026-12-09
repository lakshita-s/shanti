# shānti — interactive world prototype

A one-page React + Vite experience for exploring an imagined future world through an editable illustrated map and short animated moments. Built with plain CSS and inline SVG; no UI component libraries.

## Run locally

```bash
npm install
npm run dev
npm run build
```

## What is in the prototype

- **Introduction:** a short entry point into the world.
- **Interactive map:** select one of eight provisional locations to reveal its description and associated moment.
- **Moment player:** open a single scene or move through the sequence in a full-screen film overlay.
- **World note and references:** a small amount of context without a separate scenes gallery, glossary, or process timeline.

## Personalize the world

### 1. Name, text, locations and scenes

Edit `src/data.js`.

- `WORLD.name` is currently `shānti` as a working title.
- Replace the provisional place names and notes in `REGIONS`.
- Replace scene titles, times, descriptions and rituals in `SCENES`.
- Keep each scene's `region` value matched to a key in `REGIONS`.

The current map geography is a fresh, provisional river-valley sketch—not a claim about your final world. Edit the `PLACES` paths and label coordinates in `src/views/MapView.jsx` to reflect your own geography. The region dot positions are the `x` and `y` values in `REGIONS` in `src/data.js`.

### 2. Add your animation and storyboard images

- Put the first finished animation at `public/video/01-waking.mp4` (or change its `src` in `src/data.js`).
- Put later finished animations in `public/video/` and set their `src` values.
- Put storyboard images in `public/sketches/` and set each scene's `still` value, for example `still: 'sketches/05-gathering.png'`.
- If a scene has neither a video nor a still image, the interface shows a quiet placeholder.

For web playback, MP4/H.264 is a broadly compatible export choice. Keep files reasonably compressed.

### 3. Add Adobe Fonts

1. In Adobe Fonts, create or open your web project and copy its kit stylesheet URL.
2. Add the stylesheet link in the `<head>` of `index.html` where the comment indicates.
3. In `src/styles/tokens.css`, replace `--font-body` and `--font-display` with the exact CSS family names supplied by Adobe Fonts.

No Google Fonts or UI libraries are used.

## Technical architecture

`App.jsx` holds the page and film-overlay state. `MapView.jsx` holds the selected location and renders the inline SVG map. `data.js` stores the world content. `Film.jsx` presents the selected scene or the full sequence. The project is front-end only and does not need a server or real-time updates.

## Deploy

The included GitHub Actions workflow builds and deploys the Vite site to GitHub Pages when you push to `main`. In your repository, set **Settings → Pages → Source → GitHub Actions**.
