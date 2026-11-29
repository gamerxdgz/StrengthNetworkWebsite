# StrengthNetwork Website

An original, responsive landing page for StrengthNetwork.

## Run locally

Open `index.html` in a browser, or run a local static server from the project folder.

## Project structure

- `index.html` — semantic page structure, navigation, platform connection details and calls to action
- `styles.css` — responsive design system, original winter-metallic artwork, responsive platform panels and motion
- `script.js` — mobile navigation, robust clipboard copy, graceful image fallbacks, loading state and accessible motion behavior
- Store navigation currently leads to an honest placeholder; replace it with the team's verified official checkout URL before launch.
- `assets/` — original StrengthNetwork screenshots and optional background image (add the files listed below)

## Add your server screenshots

The visual direction is deep winter purple, frosted lavender and metallic silver. The main gallery uses real server screenshots of spawn, PvP, RTP and leaderboards. The spawn image also anchors the hero.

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
