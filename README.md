# Ashan Perera — Portfolio

A responsive, single-page portfolio built with plain HTML, CSS and JavaScript.
There is no build step or framework dependency. Google Fonts are loaded remotely.

```
index.html      page content, metadata and structured data
styles.css      design tokens, components and responsive layouts
main.js         theme toggle, mobile navigation, section tracking and reveals
assets/         portrait, CV and favicon
```

## Run locally

Open `index.html` in a browser, or start a local server from this directory:

```
python -m http.server 8000
```

## Deploy

The site is configured as a root-level static GitHub Pages site in
`ashandperera/ashandperera.github.io`. Keep the files at the repository root;
no build command is required. Commit and push the updated files to `main` to
publish them at `https://ashandperera.github.io/`.

For Netlify, upload this directory. For Vercel or Cloudflare Pages, use the
repository root as the output directory and leave the build command empty.

## Content notes

The three recommendation cards for Senal (EquityMatch), Chaminda Perera
(S & L Autocare Center), and Akila Praveen (Solution Infinity) deliberately
contain placeholders. Replace the placeholder text with feedback approved by
each person; no quotations or endorsements have been fabricated.

The Stripe case study describes the subscription workflow at a high level.
Add technical implementation details only when they are suitable for public
disclosure. The project artwork is CSS-based and illustrative, not a product
screenshot. Contact links reuse the existing email, WhatsApp, LinkedIn and
GitHub details.
