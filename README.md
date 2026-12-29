# Stage Presence — Acme

A 10-slide HTML talk that teaches founders how to command a room before a short pitch. Built for a fictional organization called Acme.

## Problem

Founders often polish the deck and skip the room. In a short walkthrough, investors and peers read energy, stance, and attention before they finish the numbers. This talk gives a practical sequence: presence first, then the pitch.

## What I built

A keyboard-driven slide deck for an Acme founder workshop. It covers why presence comes first, a mindset reframe, blank recovery, voice, body language, purposeful movement, and practice. Speaker notes sit on each slide. Photographs from the original work deck were left out. Each missing visual is an original CSS or inline SVG illustration: a planted speaker facing a room, a friendly practice room, and a simple Acme wordmark.

## How it works

Open `index.html` in a browser. The stage is a fixed 1280×720 canvas that scales to the window. Arrow keys, space, and on-screen buttons move through 10 slides. **F** toggles fullscreen, **S** opens speaker notes, and **?** shows shortcuts. Hash links such as `#4` jump to a slide. A reduced-motion path freezes looping animation and keeps the teaching pose visible. Fonts load from the local `fonts/` folder, so the deck works offline.

## Stack

- HTML, CSS, and JavaScript
- Offline Inter and Sora fonts (`woff2`)
- Inline SVG illustrations (no photographs)

## What I learned

A talk deck is a small website: relative paths, local fonts, and a complete folder matter as much as the slides. Replacing photos with drawings kept the teaching point without using real people or real brand marks. Scrubbing also meant checking speaker notes, filenames, and helper pages, not only the visible headlines.

## Screenshots

Title slide:

![Title slide: Command the room](screenshots/title-slide.png)

Teaching slide:

![Teaching slide: You are the demo](screenshots/teaching-slide.png)

## How to run it locally

1. Keep `index.html`, `styles.css`, `script.js`, and the `fonts/` folder together.
2. Open `index.html` in Chrome, Edge, Safari, or Firefox.
3. Use arrows or space to advance. Press **F** for fullscreen, **S** for speaker notes, **?** for shortcuts.

A single `index.html` file is not enough for the folder version. The deck also needs `styles.css`, `script.js`, and `fonts/`.

Optional copies in this repo:

- `offline.html` — a small page that links to the deck and the offline zip
- `stage-presence-offline.zip` — the folder packed for offline use

A single-file standalone HTML was skipped. Inlining the offline fonts as base64 produced accidental letter runs that failed the portfolio scrub search, so the folder version and the zip are the supported copies.

There is no live hosted demo. This repository is the portfolio copy.

## License

MIT. See [LICENSE](LICENSE). The bundled Inter and Sora fonts remain under the SIL Open Font License 1.1; see [fonts/OFL-Inter.txt](fonts/OFL-Inter.txt) and [fonts/OFL-Sora.txt](fonts/OFL-Sora.txt).
