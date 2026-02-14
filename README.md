# Valentine's Day Page

A single-page Valentine's Day UI: "Will you be my valentine?" with a runaway **No** button and a **Yes** button that triggers party lights and popping GIFs.

## What it does

- **Copy link** — Use the "Copy link" button (top-right) to copy the current page URL to the clipboard so you can share it.
- **No button** — Hovering near the "No" button makes it jump to a new random spot so it's hard to click.
- **Yes button** — Clicking "Yes" shows a thank-you message, animated party lights, and celebration/heart GIFs across the screen.

## Run locally

1. Open the folder in a browser:
   - Double-click `index.html`, or  
   - From the project folder run a simple server, e.g.  
     `npx serve .`  
     or  
     `python -m http.server 8000`  
     then visit `http://localhost:8000` (or the port shown).

2. **Copy link** when opening via `file://` will copy a local path; for a shareable link, host the folder (see below).

## Hosting (to get a shareable link)

Host the project as a static site so the link works for others:

- **Netlify** — Drag and drop this folder on [app.netlify.com/drop](https://app.netlify.com/drop), or connect a Git repo that contains these files.
- **GitHub Pages** — Push the repo to GitHub, enable Pages for the repo, and set the source to the branch that contains `index.html` (and optionally the root or `/docs`).
- **Vercel** — Import the project and deploy; it will serve the files as static assets.

After deployment, open the site URL and use **Copy link** to share that URL.

## Custom GIFs

Edit the `GIF_URLS` array in `script.js`: replace the list with your own image or GIF URLs (one per line). Each URL is shown once with no repeats, and GIFs are placed around the edges so the center stays clear for the message.

## Files

- `index.html` — Page structure, question, Yes/No buttons, copy-link control, celebration overlay.
- `styles.css` — Minimalist layout, love/romance theme, party lights, celebration and GIF styles.
- `script.js` — Runaway "No" logic, "Yes" celebration (lights + GIFs), copy-link behavior; `GIF_URLS` for your links.

No build step or dependencies; works in a modern browser.
