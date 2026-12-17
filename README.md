# ALA! — Albuquerque Lowtechs Anonymous

Static website for the [Albuquerque Lowtechs Anonymous](https://www.eventbrite.com/e/albuquerque-lowtechs-anonymous-tickets-798974804147?aff=oddtdtcreator) hacker meetup.
Cyberpunk terminal theme, zero dependencies — plain HTML/CSS/JS that deploys anywhere.

## Files

| File | Purpose |
|---|---|
| `index.html` | Page structure (hero, about, format, next meetup, contact) |
| `css/style.css` | All styling: CRT scanlines, glitch title, neon palette |
| `js/main.js` | **`CONFIG` object at the top — edit event details here** + effects |
| `img/ala-logo.png` | Hero logo (black bg blends via CSS) |
| `CNAME` | Custom domain for GitHub Pages / Cloudflare Pages |
| `Caddyfile` | Ready-to-use Caddy config for self-hosting |
| `deploy.sh` | One-shot deploy script for a Linux server (git pull) |

## Editing content

- **Event details** (date, time, venue, price, ticket link): edit the `CONFIG` object at the top of `js/main.js`. Leave `dateLabel: ""` to show "Dates announced on Eventbrite" instead of a hard-coded date.
- **About / format copy**: edit the paragraphs in `index.html`.
- **Contact email**: set `contactEmail` in `CONFIG`; empty string hides the line.

## Preview locally

```sh
cd lowtechanon
python3 -m http.server 8080
# open http://localhost:8080
```

## Deploy

Pushes to `main` deploy automatically via GitHub Pages; the `CNAME` file pins the
custom domain (`lowtechanon.com`), whose DNS is managed in Cloudflare.

## Notes

- No build step, no framework, no external fonts/CDNs — the whole site is a few KB and loads instantly.
- Respects `prefers-reduced-motion` (glitch/typing effects disable themselves).
- The Eventbrite link in `CONFIG.nextMeetup.ticketUrl` is the source of truth for dates/tickets; the site just points at it.