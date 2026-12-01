# Ashan Perera — Portfolio

A responsive, single-page portfolio built with plain HTML, CSS and JavaScript.
There is no build step or framework dependency. Google Fonts are loaded remotely.

```
index.html        page content, metadata and structured data
styles.css        design tokens, components and responsive layouts
main.js           theme, navigation, section tracking, reveals, enquiry handoff
assets/           portrait, CV and favicon
.claude/agents/   review personas (orchestrator, Seliya, Max) used to critique the site
```

Page order is deliberate: hero, expertise, **work**, experience, tool strip,
Stripe case study, why-me, contact. Proof comes before the engineering detail,
because the primary visitor is a business owner, not a recruiter.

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

Nothing on this page is fabricated. There are no invented testimonials,
metrics, client logos or conversion claims, and the project artwork is
CSS-based illustration rather than a product screenshot. Keep it that way.

The `#why-me` section holds three trust cards written in Ashan's own voice.
It replaced an earlier testimonial block whose placeholder quotes were removed
rather than invented. The anchor is deliberately *not* called `kind-words`
any more, so it stops promising quotes that do not exist.

The Stripe case study describes the subscription workflow at a high level.
Add implementation details only when they are suitable for public disclosure.

### Content still needed from Ashan

These are the gaps a prospective client raised that cannot be filled without
real information. Each is a genuine business fact, so none has been guessed at:

1. **Price guidance.** There is currently no indication of cost anywhere. A
   range ("most business sites are £X–£Y") is enough; its absence reads as
   expensive.
2. **Typical timeline.** How long a small business site actually takes.
3. **Who edits it afterwards.** Whether the client can change their own phone
   number, prices and photos, or has to come back each time.
4. **One real, attributed client quote.** S&L Auto Care is a live, paid, named
   project already linked from `#work`. One approved sentence with a name and
   company would outweigh all three trust cards. Do not ship a placeholder.

## Known follow-ups

- **`styles.css` needs a consolidation pass.** Six separate `:root` blocks
  redefine the same tokens (`--section-y` six times, `--gutter` four,
  `--shell` twice), `.hero__title` carries twelve competing `font-size`
  declarations of which nine are dead at any viewport, and 27 media-query
  blocks cover only five distinct conditions. There is also roughly 24 rules'
  worth of dead CSS for the removed testimonial component
  (`.testimonial-card`, `.testimonials-grid`, `.avatar`, `.quote-mark`,
  `.eyebrow__sep` and friends) with zero matching markup. Merging these is
  pure maintenance with no intended visual change — verify with before/after
  screenshots at 375, 430, 768, 900 and 1440.
- **Type scale.** H2 currently renders at four different sizes and body copy
  at four near-identical ones; `.contact__title` is as large as the hero `h1`.
  Worth settling on five steps once the consolidation above lands.
- **`.trust-grid`** collapses to one column at 900px while the other grids
  collapse at 700px. Harmless today, but it is the same drift.
- **`assets/Ashan-Perera-CV.docx`** is published alongside the PDF. It is an
  editable copy served publicly and is referenced nowhere; consider removing
  it from the deployed directory.
- **A dedicated 1200x630 share image.** `og:image` currently points at the
  852x1280 portrait, which crops awkwardly in a `summary_large_image` card.
