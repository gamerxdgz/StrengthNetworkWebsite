# StrengthNetwork Website

An original, responsive landing page for StrengthNetwork.

## Run locally

Open `index.html` in a browser, or run a local static server from the project folder.

## Project structure

- `index.html` — semantic page structure, navigation, platform connection details and calls to action
- `styles.css` — responsive design system, original winter and ice-inspired artwork, responsive platform panels and motion
- `script.js` — mobile navigation, robust clipboard copy, graceful image fallbacks, loading state and accessible motion behavior
- Store navigation currently leads to an honest placeholder; replace it with the team's verified official checkout URL before launch.
- `assets/` — original StrengthNetwork screenshots and optional background image (add the files listed below)

## Add your server screenshots

The visual direction is midnight navy, icy blue and frosted silver. The main gallery uses real server screenshots of spawn, PvP, RTP and leaderboards. The spawn image also anchors the hero.

Place your own screenshots in `assets/` with these exact names:

| File | Used for | Suggested dimensions |
|---|---|---:|
| `spawn.png` | Winter spawn hero and gallery (uploaded) | 1920 × 1100 |
| `pvp.png` | PvP arena gallery (uploaded) | 1600 × 1000 |
| `rtp.webp` | Random teleport gallery (not uploaded yet) | 1600 × 1000 |
| `leaderboards.png` | Player leaderboard gallery (uploaded) | 1600 × 1000 |
| `community.webp` | Vote/community panel (not uploaded yet) | 1600 × 1000 |
| `java.webp` | Java gameplay panel (not uploaded yet) | 1600 × 1000 |
| `bedrock.webp` | Bedrock gameplay panel (not uploaded yet) | 1600 × 1000 |
| `eaglercraft.webp` | Eaglercraft gameplay panel (not uploaded yet) | 1600 × 1000 |
| `background.png` | Optional site-wide background layer | 1920 × 1080 or larger |

The CSS artwork remains visible if a screenshot has not been added yet. The optional `background.png` adds a subdued site-wide backdrop; a dark overlay keeps text and panels readable. The hero image loads eagerly; lower-page images use lazy loading.

## Originality, licensing and safety

- The visual identity, layout implementation, page copy and CSS artwork are original to this project.
- The design takes broad inspiration from modern Minecraft community-site conventions, not any one site's proprietary implementation.
- No ArchMC logo, screenshots, source code, copy, or other proprietary assets are included.
- Only use screenshots made by the StrengthNetwork team or assets the team has permission to publish.
- Typography uses the visitor's installed system fonts; there are no remotely hosted font requests.
- No analytics, tracking scripts, advertisements, third-party JavaScript libraries, external font services, or external image hosts are used.
- The page is static HTML, CSS and JavaScript. It does not require a paid API, subscription, build service or runtime account.
- The page uses no framework or build step.

## Page sections

- Minecraft Server Rules and Discord Chat Rules are published in the Rules section.
- Voting links are provided for Top Eagler Servers and Eaglercraft Servers.
- Explore — spawn, PvP, RTP and leaderboard screenshot gallery

- Home — original network identity and primary route into the site
- Play — Java, Bedrock and Eaglercraft connection details with copy controls
- Vote — the currently listed voting destination
- Store — visible placeholder; no checkout destination is linked until the team confirms its official shop URL
- Help — short answers based only on the connection information currently published
- Staff and Community — directs visitors to the published Discord invite

## Before production

The repository was initially empty, so existing staff-application and private-support backend integrations could not be recovered. The current calls to action direct visitors to the community Discord; connect approved application/support endpoints if the team wants those workflows on the site.

Confirm server addresses, Discord invite, voting destination, official store/checkout URL, legal wording and any live-status claims with the server team before launch. Do not substitute third-party server-listing store links: similarly named legacy listings may refer to a different server. The site is not affiliated with or endorsed by Mojang or Microsoft.


## Private Support Center integration

The Support Center form is present and validates its fields in the browser. It intentionally does **not** create pretend tickets: the static GitHub Pages site has no private server-side runtime, database, or Discord bot credentials. Until the owner deploys and configures an API, the form explains that ticket submissions are not connected and visitors should use the official Discord support channels.

### Frontend configuration

In `script.js`, find:

```js
const SUPPORT_API_URL = "";
```

After deploying the backend over HTTPS, set the value to the full public ticket-creation endpoint, for example:

```js
const SUPPORT_API_URL = "https://api.example.com/v1/support/tickets";
```

Replace the example with the owner's real endpoint. Do not put a Discord bot token, webhook secret, database password, or other private credential in `script.js`, HTML, CSS, or any other browser-delivered file. Everything in this repository is public to site visitors.

### API contract expected by the website

The website sends a JSON `POST` request with `Content-Type: application/json`:

```json
{
  "name": "PlayerName",
  "category": "General Support",
  "subject": "Can't connect to the server",
  "message": "I get an error when trying to join..."
}
```

The category is one of: `General Support`, `Player Report`, `Bug Report`, `Purchase / Donation`, or `Other`.

On success, return HTTP `201 Created` (or another 2xx status) with JSON containing a private HTTPS ticket URL:

```json
{
  "ticketUrl": "https://support.example.com/ticket/UNGUESSABLE_PRIVATE_TOKEN"
}
```

The website displays the link only after a successful response. On failure, return a non-2xx status and a short, visitor-safe JSON message such as `{"message":"Please try again later."}`. Never return internal stack traces, bot credentials, or private staff data. The frontend requires an HTTPS `ticketUrl`.

### Recommended backend and Discord bot flow

1. Deploy a small backend API (for example, Node.js/Express, Cloudflare Worker, or another server-side service) at the configured HTTPS endpoint. GitHub Pages cannot run this API itself.
2. Validate every field again on the server. Enforce the same length limits, allow only the listed categories, trim input, escape/encode untrusted text when displaying it, and reject malformed requests.
3. Add server-side rate limiting and abuse protection. Consider a CAPTCHA or challenge if spam becomes a problem. The hidden honeypot field in the form is only a basic extra signal, not a replacement for rate limits.
4. Configure CORS to allow only the published StrengthNetwork website origin. Do not use wildcard CORS with credentials.
5. Generate a cryptographically random, unguessable ticket identifier/token. Store the ticket and messages in a database. Do not use sequential IDs or expose database record IDs as private ticket links.
6. Have the backend notify the Discord bot/service. The bot can post a formatted ticket notification in a staff-only channel and optionally create a private Discord thread/channel with carefully restricted permissions. The bot should never trust user-supplied Discord IDs or role names.
7. Let the backend map replies from staff to the ticket record and provide a secure ticket conversation page/API. The private ticket URL should use a high-entropy token, be served over HTTPS, and be treated like a password: anyone holding it may be able to access the ticket.
8. Return the private ticket URL only after the ticket is safely stored. If Discord is temporarily unavailable, queue/retry the staff notification rather than losing the ticket.
9. Add a retention/deletion policy and restrict staff access. Avoid collecting email addresses unless the team genuinely needs them. Never ask users for Minecraft/Microsoft passwords, payment-card details, recovery codes, or other secrets.

### Discord bot secret handling

- Create a dedicated bot/application and invite it only with the minimum permissions required for the staff-ticket workflow.
- Store the bot token and any webhook secret in the backend provider's encrypted environment/secret settings.
- The backend calls Discord using the secret. The browser must call only the owner's backend API; never call Discord's bot API directly from this static website.
- Verify Discord interaction signatures if using Interactions/webhooks. Check permissions and authorization on every staff-only action.
- Keep ticket channels private by default, verify overwrite permissions, and test with a non-staff account before launch. Do not assume that an unlisted channel or hard-to-guess URL alone provides access control.

### Owner launch checklist

- [ ] Choose and deploy the backend/API host.
- [ ] Set up a database for tickets and messages.
- [ ] Create/configure the Discord bot and staff-only destination.
- [ ] Add bot credentials as server-side secrets only.
- [ ] Implement ticket creation, private ticket retrieval, staff replies, and abuse controls.
- [ ] Configure HTTPS and exact-origin CORS.
- [ ] Set `SUPPORT_API_URL` in `script.js` to the real endpoint.
- [ ] Test successful tickets, invalid fields, rate limits, expired/invalid links, Discord outages, and access from a non-staff account.
- [ ] Publish the real privacy/retention information and tell players how to contact staff if the service is unavailable.

**Important:** This repository contains the complete frontend form and integration contract, not a deployed ticket backend or Discord bot. The owner must supply/deploy those services and credentials before real tickets, private reply links, or Discord notifications can work.
