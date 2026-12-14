# Smoke'Em website

The one-page site for **Smoke'Em**, a VR drift and car-combat game for Meta Quest, plus its privacy policy.
Plain HTML / CSS / a little vanilla JS: no build step, no framework, no cookies, no trackers, no analytics.
Fonts (Barlow, Barlow Semi Condensed, Reggae One, Silkscreen, SIL OFL) are self-hosted in `fonts/` (`css/fonts.css`): no request goes to Google.

Live: https://smokeem-vr.com/ (privacy policy: https://smokeem-vr.com/privacy/).
Served by GitHub Pages; https://mayeulhp.github.io/smoke-em-site/ redirects there.

```
index.html          the page (hero, trailer, pitch, modes, screens, fact sheet, Discord, press, footer)
press/index.html    press kit (fact sheet, descriptions, features, screenshots in press/img/)
privacy/index.html  privacy policy  → /privacy/ (same text as docs/privacy.md in the game repo; edit both)
404.html            "Lost in the smoke"
config.js           ALL the placeholders (see below)
js/site.js          fills placeholders, trailer click-to-load, screenshot viewer
css/style.css       the look (direction A "Vitres" + the PS1 jewel case in the hero)
img/                screenshots (WebP, lossless) + og-placeholder.jpg
favicon.svg, favicon-32.png, apple-touch-icon.png
.nojekyll           tells GitHub Pages to serve the files as they are
```

## Filling in the placeholders

Open **`config.js`** and replace each `null` with a string. While a value is `null`, the page shows a
dashed orange **TODO** marker in its place (links get a small TODO badge and go nowhere), so it is easy
to see what is missing.

| key | where it shows |
| --- | --- |
| `studioName` | footer ©, press block |
| `storeUrl` | top-bar Store button, hero button, footer |
| `discordUrl` | top-bar Discord button, hero button, Discord band, footer |
| `trailerYoutubeId` | the 16:9 trailer frame (only the ID, e.g. `dQw4w9WgXcQ`; loads youtube-nocookie.com on click) |
| `contactEmail` | press block |
| `releaseDate`, `price`, `platforms` | hero line, fact sheet, press block |
| `pressKitUrl` | Press kit button (now `press/`, the press kit page; TODO there: full-size screenshots, logo, key art, trailer) |
| `privacyDeveloperName`, `privacyLastUpdated` | unused (the policy text is written in privacy/index.html) |

Things that are NOT in `config.js` (search the HTML for `PLACEHOLDER`):

- **Share preview** (`<meta property="og:…">` / `twitter:` in `index.html`): absolute URLs to
  `https://smokeem-vr.com/…`; replace
  `img/og-placeholder.jpg` with real key art (1200 × 630).
- **Screenshots**: `img/*.webp` are the game's 576 × 360 menu cards. Drop in better captures
  (1920 × 1080, with the PSX post pass) under the same names, or edit the `src` in `index.html`.
  They are shown with `image-rendering: pixelated`, so keep them unfiltered.
- **Japanese decor** (スモーケム, 煙に巻け。, mode katakana) is decoration only, always next to English.
  Have it checked by a Japanese speaker before a public launch.

## Custom domain

The site is served at **smokeem-vr.com** (registered at OVH, OVH DNS):

- `CNAME` file at the repo root: `smokeem-vr.com`.
- DNS: apex `A` records to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`,
  `AAAA` to `2606:50c0:8000::153` … `2606:50c0:8003::153`; `www` is a `CNAME` to `mayeulhp.github.io.`
  (GitHub redirects www to the apex). Mail records (MX / SPF) are OVH's and are left alone.
- HTTPS enforced in Settings → Pages.

All other paths are relative, so the site works both under `/smoke-em-site/` and at a domain root.

Note: the privacy URL Meta's Data Use Checkup points to should not change once submitted.
