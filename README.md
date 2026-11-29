# NBL World

**Gold · Current Founder direction.** [NBL World](https://nblworld.com/) is the public discovery and commerce site. It hosts the shop and company profile and links to the existing external storefronts. [New Beansland](https://newbeansland.org/) hosts the full NBL experience, including World Cards and member entry points. The Beans repository owns the AI, shared backend and Android app. Pulse owns social infrastructure. Desk owns internal decisions and handoffs.

| Area | Repository location |
| --- | --- |
| Public storefront and company profile | `index.html`, `company-profile.html`, `assets/` |
| Existing hosted URLs and handoffs | Root HTML, associated styles and scripts, `CNAME`, `sitemap.xml` |
| Verification | `scripts/`, `tests/`, `playwright.config.mjs` |
| GitHub checks | `.github/workflows/` |

**Purple · Public with context.** Existing member URLs on NBL World hand off to `newbeansland.org`. NBL-owned account access and checkout live on `.org`, while the existing independent commerce links remain on NBL World.

**Red · Protected.** University implementation and related legacy source and tests are on hold.

**Gray · Historical.** The [October 8 routing proposal and October 14 correction](https://github.com/FounderNBL/nblworld.com/blob/6843dd09e62ceb64fe6d9ccffb3ffb4a636e61d0/README.md) remain in Git history. The October 14 decision superseded the October 8 member routing proposal.
