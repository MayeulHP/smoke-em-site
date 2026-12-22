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
js/site.js          fills placeholders, optional YouTube trailer swap, screenshot viewer
css/style.css       the look (direction A "Vitres" + the PS1 jewel case in the hero)
img/hero.webp       hero background (1920 × 1080)
img/shots/          screenshots: <name>.webp 1600 × 900 + <name>-t.webp 800 × 450 thumbnails
img/og.jpg          share image (1200 × 630, from the store cover)
img/trailer-poster.jpg  trailer poster frame
video/              smokeem-trailer.mp4 (trailer v9 = v8 with one gesture pixelated, 720p30 H.264 + AAC, faststart, 24 MB)
press/img/full/     full-size press screenshots; press/img/logo/ logo, key art, icon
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
| `trailerYoutubeId` | optional: replaces the self-hosted trailer with a click-to-load youtube-nocookie.com player (then add YouTube back to privacy section 13) |
| `contactEmail` | press block |
| `releaseDate`, `price`, `platforms` | hero line, fact sheet, press block |
| `pressKitUrl` | Press kit button (`press/`, the press kit page) |
| `privacyDeveloperName`, `privacyLastUpdated` | unused (the policy text and its date are written in privacy/index.html) |

Things that are NOT in `config.js`:

- **Share preview** (`<meta property="og:…">` / `twitter:` in `index.html`): absolute URLs to
  `https://smokeem-vr.com/img/og.jpg` (1200 × 630).
- **Screenshots**: `img/shots/`. Exported with nearest-neighbour scaling and shown with
  `image-rendering: pixelated`, so keep new ones unfiltered.
- **Trailer**: `video/smokeem-trailer.mp4`. Keep it well under GitHub's 100 MB file limit; re-encode with
  `ffmpeg -i master.mp4 -vf "fps=30,scale=1280:720:flags=lanczos,setsar=1" -c:v libx264 -preset slow -b:v 2300k (2 passes) -c:a aac -b:a 128k -movflags +faststart`.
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
