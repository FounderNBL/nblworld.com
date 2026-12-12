## Current repository operating rules — December 12, 2026

- Follow GitHub access controls, branch protections, required reviews and checks, licensing, and secret-handling rules.
- Follow current authorized project direction and repository instructions. Preserve working features, historical source and unrelated release holds.
- Compare current source, open changes, dependent repositories and deployed revisions before repair or merge. Resolve genuine conflicts without overwriting newer work.
- Complete authorized work where tooling permits; report actual execution evidence and remaining blockers, not promises or repeated approval requests.
- Keep customer interfaces simple and free of unnecessary internal terminology and decorative status symbols. Respect individual presentation preferences.
- Repository flow: the owning repository maintains implementation and tests; deployment hosts serve released revisions; authorized coordination records hold decisions, task ownership, dependencies and receipts, not executable product code. Verify downstream integrations after changes.
- Preserve authentication, account isolation, cost controls and protected content. Signing, spending and separately held releases require their own authorization.

# NBL World — real-world business and commercial opportunities

**Founder direction, December 2, 2026.** NBLWorld.com advertises the company behind New Beansland and its real-world capabilities: Operation Build-A-Block (planned), logistics, space rental opportunities when verified, local business development, partnerships and project inquiries. NewBeansland.org is the digital economy: Beans, Pulse, memberships, online purchases and digital service catalog. A local business may receive an approved temporary feature on .org, then move to its own independent website and domain under agreed terms. World advertises that business-development capability; it does not duplicate .org's storefront, account system, social platform or membership catalog. Keep existing independent clothing/book links and company profile, Work With NBL flyer and QR destination. No invented rental listings, transportation availability, nonprofit status, campaign launch, fundraising, prices or commitments. School remains in hibernation. Only approved public information belongs here; Desk planning stays private.

## Existing repository map (retained)

# NBL World

**Earlier repository orientation (superseded where inconsistent).** [NBL World](https://nblworld.com/) is the public discovery and commerce site. It hosts the shop and company profile and links to the existing external storefronts. [New Beansland](https://newbeansland.org/) hosts the full NBL experience, including World Cards and member entry points. The Beans repository owns the AI, shared backend and Android app. Pulse owns social infrastructure. Desk owns internal decisions and handoffs.

| Area | Repository location |
| --- | --- |
| Public storefront and company profile | `index.html`, `company-profile.html`, `assets/` |
| Existing hosted URLs and handoffs | Root HTML, associated styles and scripts, `CNAME`, `sitemap.xml` |
| Verification | `scripts/`, `tests/`, `playwright.config.mjs` |
| GitHub checks | `.github/workflows/` |

**Purple · Public with context.** Existing member URLs on NBL World hand off to `newbeansland.org`. NBL-owned account access and checkout live on `.org`, while the existing independent commerce links remain on NBL World.

**Red · Protected.** University implementation and related legacy source and tests are on hold.

**Gray · Historical.** The [October 8 routing proposal and October 14 correction](https://github.com/FounderNBL/nblworld.com/blob/6843dd09e62ceb64fe6d9ccffb3ffb4a636e61d0/README.md) remain in Git history. The October 14 decision superseded the October 8 member routing proposal.
