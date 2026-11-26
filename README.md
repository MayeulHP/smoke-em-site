# Smoke'Em website

The one-page site for **Smoke'Em**, a VR drift and car-combat game for Meta Quest, plus its privacy policy.
Plain HTML / CSS / a little vanilla JS: no build step, no framework, no cookies, no trackers, no analytics.
Fonts come from Google Fonts (Barlow, Barlow Semi Condensed, Reggae One, Silkscreen).

Live (GitHub Pages): https://mayeulhp.github.io/smoke-em-site/

```
index.html          the page (hero, trailer, pitch, modes, screens, fact sheet, Discord, press, footer)
privacy/index.html  privacy policy  → /privacy/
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
| `studioName` | footer ©, press block, privacy policy ("STUDIO NAME") |
| `storeUrl` | top-bar Store button, hero button, footer |
| `discordUrl` | top-bar Discord button, hero button, Discord band, footer |
| `trailerYoutubeId` | the 16:9 trailer frame (only the ID, e.g. `dQw4w9WgXcQ`; loads youtube-nocookie.com on click) |
| `contactEmail` | press block, privacy policy (sections 4 and Contact) |
| `releaseDate`, `price`, `platforms` | hero line, fact sheet, press block |
| `pressKitUrl` | Press kit button (put a zip in the repo, e.g. `presskit/smokeem.zip`, and use that relative path) |
| `privacyDeveloperName`, `privacyLastUpdated` | top of the privacy policy |

Things that are NOT in `config.js` (search the HTML for `PLACEHOLDER`):

- **Share preview** (`<meta property="og:…">` / `twitter:` in `index.html`): absolute URLs to
  `https://mayeulhp.github.io/smoke-em-site/…`; change them when you get a domain, and replace
  `img/og-placeholder.jpg` with real key art (1200 × 630).
- **Screenshots**: `img/*.webp` are the game's 576 × 360 menu cards. Drop in better captures
  (1920 × 1080, with the PSX post pass) under the same names, or edit the `src` in `index.html`.
  They are shown with `image-rendering: pixelated`, so keep them unfiltered.
- **Japanese decor** (スモーケム, 煙に巻け。, mode katakana) is decoration only, always next to English.
  Have it checked by a Japanese speaker before a public launch.
- `404.html` has `<base href="/smoke-em-site/">`: change it to `/` on a custom domain.

## Custom domain later

1. Buy the domain. Add a file named `CNAME` at the repo root containing just the domain, e.g.
   `smokeem.example` (or set it in GitHub → Settings → Pages → Custom domain, which writes the file).
2. DNS at the registrar:
   - apex (`smokeem.example`): four `A` records to `185.199.108.153`, `185.199.109.153`,
     `185.199.110.153`, `185.199.111.153` (and optionally `AAAA` to `2606:50c0:8000::153`,
     `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`);
   - `www` (or a subdomain like `play.example.com`): a `CNAME` record to `mayeulhp.github.io`.
3. Wait for DNS, then tick **Enforce HTTPS** in Settings → Pages.
4. Update the share-preview URLs in `index.html` and the `<base>` in `404.html`.

All other paths are relative, so the site works both under `/smoke-em-site/` and at a domain root.

Note: the privacy URL Meta's Data Use Checkup points to should not change once submitted.
