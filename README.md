# StrengthNetwork Website

An original, responsive landing page for StrengthNetwork.

## Run locally

Open `index.html` in a browser, or run a local static server from the project folder.

## Project structure

- `index.html` — semantic page structure, navigation, platform connection details and calls to action
- `styles.css` — responsive design system, angled image panels, overlapping cards, placeholders and motion
- `script.js` — mobile navigation, robust clipboard copy, graceful image fallbacks, loading state and accessible motion behavior
- Store navigation currently leads to an honest placeholder; replace it with the team's verified official checkout URL before launch.
- `assets/` — original StrengthNetwork screenshots (add the files listed below)

## Add your server screenshots

Place your own screenshots in `assets/` with these exact names:

| File | Used for | Suggested dimensions |
|---|---|---:|
| `hero.webp` | Wide top hero | 1920 × 900 |
| `java.webp` | Java gameplay panel | 1600 × 1000 |
| `bedrock.webp` | Bedrock gameplay panel | 1600 × 1000 |
| `eaglercraft.webp` | Eaglercraft gameplay panel | 1600 × 1000 |
| `community.webp` | Vote/community panel | 1600 × 1000 |

The CSS artwork remains visible if an image has not been added yet. The hero image loads eagerly; lower-page images use lazy loading.

## Originality, licensing and safety

- The visual identity, layout implementation, page copy and CSS artwork are original to this project.
- The design takes broad inspiration from modern Minecraft community-site conventions, not any one site's proprietary implementation.
- No ArchMC logo, screenshots, source code, copy, or other proprietary assets are included.
- Only use screenshots made by the StrengthNetwork team or assets the team has permission to publish.
- DM Sans and Space Grotesk are distributed under the SIL Open Font License and loaded from Google Fonts. For self-hosting, use official font files and retain their license notices.
- No analytics, tracking scripts, advertisements, third-party JavaScript libraries, or external image hosts are used.
- The page uses no framework or build step.

## Before production

The repository was initially empty, so existing staff-application and private-support backend integrations could not be recovered. The current calls to action direct visitors to the community Discord; connect approved application/support endpoints if the team wants those workflows on the site.

Confirm server addresses, Discord invite, voting destination, official store/checkout URL, legal wording and any live-status claims with the server team before launch. Do not substitute third-party server-listing store links: similarly named legacy listings may refer to a different server. The site is not affiliated with or endorsed by Mojang or Microsoft.
