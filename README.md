# Ashan Perera — Portfolio

A single-page personal portfolio. Plain HTML, CSS and JavaScript — no build step,
no framework, no dependencies beyond a Google Font.

```
index.html      markup + content
styles.css      design tokens and all styling
main.js         theme toggle, mobile nav, scroll spy, reveal animations
assets/         portrait, CV, favicon
```

## Run locally

Open `index.html` in a browser. Or, for a local server:

```
python -m http.server 8000
```

## Deploy (all free)

**GitHub Pages** — push this folder to a repo named `ashandperera.github.io`,
then Settings → Pages → Branch `main` / root. Live at
`https://ashandperera.github.io`.

**Netlify** — drag this folder onto https://app.netlify.com/drop.

**Vercel / Cloudflare Pages** — import the repo; no build command, output
directory is the project root.

## Editing the content

Everything is in `index.html` and reads top to bottom in page order.
Colours live in the `:root` / `[data-theme]` blocks at the top of `styles.css`.
