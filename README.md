# japan-appreciation-website-v2

A cinematic Japan appreciation website featuring places like Mount Fuji, Fushimi Inari Shrine, Himeji Castle, Tokyo, Akihabara, Sensoji Temple, Ibaraki, and Arashiyama Bamboo Forest.

This project started as one of Joem's first web projects back in 2020. In 2026, it was revisited and edited with AI assistance to make it look more polished while keeping the original idea, assets, and appreciation theme intact.

## What changed in v2

- Reworked the original layout into a modern cinematic landing page.
- Added a cleaner fixed navigation bar.
- Improved typography with a Japanese-inspired serif heading style.
- Rebuilt the destination sections into responsive content/video cards.
- Fixed the large-resolution videos so they display in a proper 16:9 frame without awkward cropping or oversized layouts.
- Removed the old jQuery dependency and replaced it with lightweight vanilla JavaScript.
- Added smoother scroll reveal effects.
- Cleaned up references and footer content.

## How to preview locally

From this folder, run:

```bash
python3 -m http.server 4173
```

Then open:

```text
http://127.0.0.1:4173
```

Stop the preview server with `Ctrl + C`.

## Project files

- `index.html` — main page content and structure
- `style.css` — full visual redesign and responsive styling
- `javascript.js` — navbar behavior, reveal animations, and video playback handling
- `*.mp4` / `*.mkv` — original video assets used across the site
- `fb.png`, `ig.png`, `twt.png` — social icon assets

## Note

This is a personal early-project restoration/redesign: the goal was not to erase the original 2020 work, but to preserve it and make it feel cleaner, more modern, and easier to present.
