<img width="1774" height="887" alt="social-preview-v01" src="https://github.com/user-attachments/assets/bce6e34d-84a1-4d0b-be3f-166c0b66beb5" />

# Funding for ANY Reason

A lightweight, static funding application widget for Moonshine Capital. It embeds the existing Tally application, forwards allowlisted referral/campaign parameters, and supports direct traffic as well as partner-distributed links.

**[Live widget](https://funding-any-reason.vercel.app/)** · [Widget tasks](./TASKS.md) · [Master development roadmap](https://github.com/JFeimster/moonshine-capital-portal/blob/main/TASKS.md)

## Architecture and ownership

```text
Partner Command Center (approved partner/destination registry)
  → Distilled Go (studio redirect)
  → Funding for ANY Reason (this repository)
  → Tally w4R2Ad
  → Moonshine Capital Portal (signed webhook and PCC verification)
  → Notion Funding Leads (canonical operational state)
  → operator review / future gated HubSpot handoff
```

Direct visitors can also use the widget without a referral. This repository owns the browser presentation and URL forwarding, not applicant persistence, partner identity, CRM synchronization or underwriting.

| System | Responsibility |
| --- | --- |
| [Partner Command Center](https://github.com/JFeimster/partner-command-center) | Partner and studio-link ownership, approved destination policy |
| [Distilled Go](https://github.com/JFeimster/distilled-go) | Partner tracking redirects and resolved slug forwarding |
| [Moonshine Capital Portal](https://github.com/JFeimster/moonshine-capital-portal) | Signed intake, canonical normalization, server-side verification and Notion persistence |
| [Tally](https://tally.so/r/w4R2Ad) | Applicant-facing form |

## Repository layout

- `index.html` — flagship campaign homepage; legacy framed and tracked root traffic routes to `/embed/`.
- `attribution.js` — shared browser-safe embed and full-form URL builders.
- `tests/attribution.test.cjs` — Node regression tests.
- `.github/workflows/verify-attribution.yml` — scoped attribution CI.

## Attribution contract

- Accept a studio slug of the form `p-` followed by 32 lowercase hexadecimal characters from `referral_code` or `ref`; forward it as `referral_code`. Duplicate keys and conflicting nonempty aliases are rejected.
- Forward only unique, validated `utm_source`, `utm_medium`, `utm_campaign`, and `utm_content` values (up to 100 characters each).
- Do not forward arbitrary query parameters, claimed partner IDs, session IDs or applicant contact fields as standalone parameters. Campaign values must not contain personal information or secrets.
- Browser syntax validation is **not** partner ownership verification, proof of a visitor click or contact consent. The canonical portal verifies active link ownership server-side.
- Construct the iframe URL explicitly rather than enabling Tally's automatic parameter-forwarding loader. The full-screen fallback uses the same allowlist.
- No credentials or server-side environment variables belong in this static widget.

## Local development

Requires Node.js 22 for the same test environment used in CI. No package installation or framework build is necessary.

```sh
node --test tests/*.test.cjs
```

To preview locally, serve the repository root using a static HTTP server (for example, `python -m http.server 8080`), then open `http://localhost:8080/`. The iframe loads the existing live Tally form; do not submit it during layout testing.

## Production baseline — December 15, 2026

- Widget referral forwarding and full-screen fallback shipped in [PR #1](https://github.com/JFeimster/Funding-Any-Reason/pull/1).
- The destination is approved in PCC, and Distilled Go forwards the resolved slug.
- The live desktop redirect and widget load were verified. The original controlled submission established authenticated PCC attribution and canonical Notion persistence.
- Portal fixes for the Notion reporting schema, tracking projection and single-selection dropdown normalization are deployed. The original test record was reconciled administratively; a fresh post-fix production submission and live replay test were not performed.
- Automatic HubSpot dispatch remains disabled. Consent, classification, operator approval and request-safe deal binding are handled in the upstream roadmap.

PR #2 added a compact responsive wrapper and guarded resize receiver. Real Tally resize compatibility and full desktop/mobile visual validation remain outstanding.

## Development priorities

See [TASKS.md](./TASKS.md) for widget-owned work. Shared phases, backend acceptance criteria and CRM rollout decisions live in the [portal master checklist](https://github.com/JFeimster/moonshine-capital-portal/blob/main/TASKS.md). Preserve the existing attribution contract and avoid duplicate forms, webhooks, registries or CRM pipelines. No additional live test submissions or CRM writes without explicit authorization.

## Published campaign media

- [Landscape commercial](https://youtu.be/iWW-BG0VmCI) — `commercial-v03.mp4`, 45 seconds.
- [Vertical Short](https://youtube.com/shorts/3pMWDB2vFnc) — `short-v02.mp4`, 45 seconds.
- [Publishing metadata and asset locations](marketing/youtube-metadata.md).
- [Timed Short captions](marketing/captions/short-v02.srt).

Both videos were published December 15, 2026. Keep video masters, voiceover audio, raw captures and private intake records in the local production archive, not this static deployment repository. Public marketing traffic should use the root homepage; partner traffic uses approved tracked links. Publication is user-confirmed; independent playback and live caption QA remain outstanding.

## Capital Signal microsite — Batch 01 staged foundation

The original root widget remains unchanged. New flagship homepage: `/explore/`; branded application: `/apply/`; standalone original widget: `/embed/`; introductory routes: `/options/`, `/partners/`. All use the same Tally intake. See [routing contract](docs/ROUTING_CONTRACT.md), [design system](docs/DESIGN_SYSTEM.md) and [asset manifest](docs/ASSET_MANIFEST.md). Root cutover requires verified compatibility; no second project or form. Run `node --test tests/*.test.cjs`.

## Batch 02 — Funding discovery and visual refinement

/options/ provides eight educational funding inquiry categories with filtering and links to the canonical /apply/ route. See [funding options contract](docs/FUNDING_OPTIONS.md). Homepage uses approved Capital Signal cover art and compact proportions. Branded application has reduced CSS fallback height; actual Tally dynamic resize remains a separate validation item. Original root and standalone embed remain unchanged.

## Batch 02.1 — Campaign and application UX

Flagship film now occupies the /explore/ hero; primary CTA opens /apply/. Funding discovery uses approved Capital Signal cover as an interim hero. See [application UX notes](docs/APPLICATION_UX.md) for resize diagnostics and theme limitations.

## Batch 03 — Partner acquisition

/partners/ connects to existing PCC enrollment and Link Studio, shares campaign media and supplies a generic embed example. See [embed guide](docs/EMBED_GUIDE.md). No new partner registry or signup form.

## Batch 04 — Campaign media

Page-specific canonical artwork, eight category icons, partner media library and reusable promotional copy. See [campaign media guide](docs/CAMPAIGN_MEDIA.md) and data/campaign-assets.json. No new media generation or external publication.

## Batch 05 — SEO and measurement

Marketing sitemap and per-page social metadata, WebPage structured data and local-only allowlisted browser measurement events. See [measurement contract](docs/MEASUREMENT_CONTRACT.md). No provider collection activated; root widget remains unchanged.

## Batch 06

See [production readiness](docs/PRODUCTION_READINESS.md). Existing CI runs unit and mocked browser tests on all pushes to main. Live cutover and Tally acceptance remain gated.

## Batch 07.1 — Root homepage migration

The root now serves the existing campaign. `/explore/` remains a full homepage alias with root canonical metadata. Framed root/index visits and valid-shaped tracked root visits navigate to `/embed/` with only sanitized attribution. The compact widget, Tally runtime and form remain unchanged. Navigation for tracked marketing visitors uses the alias to avoid unintended application routing. See docs/ROUTING_CONTRACT.md.

## Batch 07.2 — Navigation and conversion copy

Shared marketing navigation: Home, Funding Options, How It Works, Partners, Direct Application; Get Funded opens branded application. FAQ and About are linked in footer. New hero video cozs13CTPzg and original commercial in section 3 both use a local click-to-play facade. New video uses existing Capital Signal artwork pending a verified dedicated thumbnail. Root compatibility and canonical Tally unchanged.

## Batch 08.2 — Funding category artwork

All eight existing taxonomy IDs now have dedicated image-led cards on / and /explore/, full-frame artwork on /options/, and individual WebP downloads plus a collection ZIP on /partners/#category-artwork. The owner-uploaded assets/funding-category/ directory and checksum manifest are reused in place. The selected set uses Working Capital v1 and the seven diversified v2 artworks. Original PNG masters and previous artwork variants remain in the separate owner archive. No additional generated assets, external storage or changes to intake.

## Batch 08.2C — Partner distribution refinement

Existing /partners/#category-artwork now offers quick access, previews, copyable category-specific captions and the existing individual/ZIP downloads. Partners obtain assigned links from PCC Link Studio; nothing is posted or tracked automatically. No additional artwork or gallery.
