# ALA! — Albuquerque Lowtechs Anonymous

Static website for the [Albuquerque Lowtechs Anonymous](https://www.eventbrite.com/e/albuquerque-lowtechs-anonymous-tickets-798974804147?aff=oddtdtcreator) hacker meetup.
Cyberpunk terminal theme, zero dependencies — plain HTML/CSS/JS that deploys anywhere.

## Files

| File | Purpose |
|---|---|
| `index.html` | Page structure (hero, about, format, next meetup, contact) |
| `css/style.css` | All styling: CRT scanlines, glitch title, neon palette |
| `js/main.js` | **`CONFIG` object at the top — edit event details here** + effects |
| `img/ala-logo.png` | Hero logo (generated with Krea2 on cyberforge; black bg blends via CSS) |
| `CNAME` | Custom domain for GitHub Pages / Cloudflare Pages |
| `Caddyfile` | Ready-to-use Caddy config for self-hosting |
| `deploy.sh` | One-shot deploy script for a Linux server (git pull) |

## Editing content

- **Event details** (date, time, venue, price, ticket link): edit the `CONFIG` object at the top of `js/main.js`. Leave `dateLabel: ""` to show "Dates announced on Eventbrite" instead of a hard-coded date.
- **About / format copy**: edit the paragraphs in `index.html` (look for `TODO(ala)` markers where your own group manifesto should go).
- **Contact email**: set `contactEmail` in `CONFIG`; empty string hides the line.

## Preview locally

```sh
cd lowtechanon
python3 -m http.server 8080
# open http://localhost:8080
```

## Deploy options (pick one)

### A. GitHub Pages (zero maintenance)

1. In the repo settings → **Pages** → Source: *Deploy from a branch* → `main` / `/`.
2. The `CNAME` file makes it serve at **https://lowtechanon.com**.
3. Point your DNS: in Cloudflare, set an A record for `lowtechanon.com` (and CNAME for `www`) to GitHub's Pages IPs (`185.199.108.153` … `.156`), or use a CNAME flattening proxy.
4. Every push to `main` redeploys automatically (~1 min).

### B. Cloudflare Pages (pairs with your existing CF DNS)

1. Cloudflare dashboard → Workers & Pages → **Create** → Pages → connect this repo.
2. Build command: *(leave empty)* · Output directory: `.`
3. Add custom domain `lowtechanon.com` in the Pages project settings — CF wires DNS automatically.

### C. Self-host on your Proxmox box (Caddy + Let's Encrypt)

```sh
# on the server, as root or a user with sudo:
sudo mkdir -p /var/www/lowtechanon && cd /var/www/lowtechanon
git clone git@github.com:<you>/lowtechanon.git .   # or rsync from your laptop
sudo cp Caddyfile /etc/caddy/Caddyfile             # merge if you have other sites
sudo systemctl reload caddy
```

Caddy handles TLS automatically (needs the domain's DNS to point at this server first).
`deploy.sh` does the git-pull + reload for future updates:

```sh
./deploy.sh   # run on the server after each push
```

## Notes

- No build step, no framework, no external fonts/CDNs — the whole site is a few KB and loads instantly.
- Respects `prefers-reduced-motion` (glitch/typing effects disable themselves).
- The Eventbrite link in `CONFIG.nextMeetup.ticketUrl` is the source of truth for dates/tickets; the site just points at it.
