# Widget development checklist

Baseline: December 15, 2026. This is the widget-specific companion to the [canonical portal roadmap](https://github.com/JFeimster/moonshine-capital-portal/blob/main/TASKS.md), not a replacement for it. See [README](./README.md).

## Delivered

- [x] Static Tally widget deployed on Vercel.
- [x] Allowlisted studio referral and campaign forwarding.
- [x] Responsive wrapper and attributed full-screen fallback.
- [x] Automated URL-builder regression tests and CI.
- [x] PCC destination approval and live Distilled Go redirect validation.
- [x] Original production submission demonstrated partner verification and Notion persistence through the canonical portal.

The original test record was corrected administratively after backend fixes. No fresh controlled production submission or live replay test was performed after the correction.

## Campaign release — December 15, 2026

- [x] Publish landscape commercial (`iWW-BG0VmCI`).
- [x] Publish vertical Short (`3pMWDB2vFnc`).
- [x] Generate local timed captions from the Short using Whisper.
- [ ] Verify live captions, related-video link and channel profile CTA in YouTube Studio.
- [ ] Complete partner distribution validation before broad rollout.

## Phase 4 — Consent and classification coordination (High)

- [ ] Coordinate approved consent/classification form changes with the portal's canonical normalization contract.
- [ ] Verify embedded and full-screen paths expose the same required fields and instructions, without manufacturing consent from browser parameters.
- [ ] Confirm any completion/next-step messaging accurately reflects actual review and consent behavior.

## Phase 6 — Widget UX (Medium)

- [ ] Remove excessive whitespace on short form steps and improve sizing on long steps.
- [x] Implement compact responsive wrapper, visible header fallback and keyboard focus states (browser layout validation pending).
- [x] Implement bounded origin/source/form-ID resize receiver with CSS fallback. Real Tally message compatibility still requires browser validation.
- [x] Preserve the existing URL builder and form destination; both fallback links use the sanitized URL.
- [x] Add resize receiver regression tests (CI pending at PR creation).
- [ ] Verify actual Tally resize protocol and desktop/mobile layouts without submitting an application.

## Phase 7 — Partner distribution (Medium)

- [ ] Coordinate reuse of the existing approved widget in PCC Affiliate Link Studio and broker profiles.
- [ ] Verify direct and partner-distributed entry points preserve the same sanitized attribution contract.
- [ ] Document reusable link/embed guidance without creating another registry or partner identity system.

## Phase 8 — Attribution and conversion measurement (Medium)

- [ ] Define widget measurement requirements with PCC and the portal; distinguish redirect requests, verified ownership and submitted/funded outcomes.
- [ ] Preserve privacy and avoid exposing applicant information in URLs or client-side analytics.
- [ ] Validate any agreed widget events against the existing reporting contract.

## Dependencies / out of scope

Phase 5 (request-safe HubSpot synchronization), canonical lead persistence, server-side partner verification and shared reporting aggregation are owned by the portal/PCC, not this widget. Track them in the [master checklist](https://github.com/JFeimster/moonshine-capital-portal/blob/main/TASKS.md).

Do not enable CRM dispatch, create new production applications, or change live form/webhook configuration as part of a widget-only patch. Mark tasks complete only with evidence.

## Microsite roadmap

- [x] Batch 01 source: shared Capital Signal design, flagship /explore/, branded /apply/, preserved /embed/, route foundations and knowledge files.
- [ ] Batch 01: verify CI, deployed routes, real Tally, cross-origin frame and partner compatibility; cut over root only after acceptance.
- [x] Batch 02 source: funding options, filters, purpose navigation and Batch 01.1 visual refinements.
- [ ] Batch 02: verify production rendering and full regression workflow; actual Tally resize remains pending.
- [ ] Batch 03: partner distribution.
- [ ] Batch 04: media integration.
- [ ] Batch 05: SEO and analytics.
- [ ] Batch 06: integrated validation.
- [ ] Batch 07: final production optimization.

## Batch 02.1

- [x] Source: hero commercial, conversion CTA, credibility section, two-column funding options hero and branded form composition.
- [ ] Verify deployment, regression suite and live browser rendering.
- [ ] Capture actual Tally height messages across all steps before changing the guarded protocol. No live submission.
- [ ] Evaluate isolated custom-domain theme separately; preserve Wix theme.

## Batch 03

- [x] Partner page, PCC links, generic embed copy and campaign assets.
- [ ] Verify production rendering, authenticated Link Studio flow and approved partner-specific embed distribution before broad rollout.

## Batch 04

- [x] Source: page-specific imagery, category visuals, partner media library, campaign copy and asset registry.
- [ ] Confirm production rendering and download/playback behavior.
- [ ] Dedicated text-free photographic funding category artwork when approved.

## Batch 05

- [x] SEO metadata, structured data, sitemap, robots and local-only measurement contract.
- [ ] Verify deployed metadata and CI.
- [ ] Confirm existing Vercel analytics enablement, usage budget and privacy configuration before connecting events to a provider.
- [ ] Validate real form start signal and canonical reporting reconciliation; no live submissions.

## Batch 06

- [x] Expand CI coverage, add mocked browser regression checks, narrow viewport safeguards and no-JS fallback.
- [ ] Verify workflow and production release.
- [ ] Actual Tally resize, partner-specific third-party embed, analytics enablement and root cutover remain open.

## Batch 07 — Live acceptance and final cutover (December 15, 2026)

- [x] Verify live root, branded application, standalone embed, and marketing routes against production.
- [x] Advance canonical Tally form `w4R2Ad` across multiple pages with synthetic non-identifying answers, stop before submission, and capture message names/payload keys only. See `docs/APPLICATION_UX.md`.
- [x] Confirm protocol mismatch (`Tally.FormHeight` vs official iframe-resizer runtime) and repair the guarded receiver to load Tally's official runtime for the exact canonical direct iframe.
- [x] Retain canonical URL builder, form, full-screen fallback, sanitized attribution forwarding, and CSS fallback. Add root/embed keyboard skip links.
- [x] Inspect active PCC links, latest registry approval/verification, and Distilled Go destination rewriting without modifying external records. A tracked redirect was not fired because the resolver increments the production redirect counter.
- [x] Keep root routed to the legacy application; no root alias/cutover because the approved destination's registry record is not a referral candidate and existing tracked partner traffic targets the root. Keep campaign at `/explore/`.
- [x] Verify canonical routes, sitemap, and robots metadata. Keep `/explore/`, `/options/`, `/partners/` in sitemap; keep `/apply/` and `/embed/` utility/noindex.
- [x] Inspect analytics configuration and source; no external collector or paid service was enabled.
- [x] Run unit suite (36/36) and Chromium browser regression (passed; simulated Tally/media). Live manual semantic accessibility and browser timing evidence are in `docs/PRODUCTION_READINESS.md`.
- [x] Run live Lighthouse accessibility and performance checks; optimize the identified hero image and record lab results in `docs/PRODUCTION_READINESS.md`.
- [x] Verify cross-origin parent embedding with attribution stripping after production cutover using a temporary localhost parent; no external records changed.
- [x] Commit `f6c2d391d096d852bd9d39a3529014e6d003d80c` on `main`; existing GitHub Actions run #17 succeeded; Vercel deployment `dpl_8MNVDfkrpZtxtfiQAMq7k1cKdjTp` is `READY`; all production routes and sitemap/robots returned HTTP 200.

No live application was submitted. No external records, form settings, analytics service, partner identity, deployment, or intake infrastructure changed.

## Batch 07.1 — Root migration

- [x] Promote campaign to root, preserve canonical homepage alias and sanitized legacy application routing; update metadata, sitemap, navigation and regression tests.
- [ ] Confirm CI and production deployment for this release.
- [ ] Live root cutover browser check and real third-party legacy link verification; do not increment production redirect counters or submit applications.

## Batch 07.2

- [x] Update navigation, hero copy, CTAs, two independent click-to-play videos and supporting static pages.
- [x] Update sitemap, canonical metadata, route allowlist, local measurement and regression tests.
- [ ] Confirm CI and production release; independently verify featured video playback/thumbnail and live visual layout.

## Batch 07.2.1

- [x] Correct hero, alias and partner video thumbnail using published matching artwork stored locally.
- [x] Remove redundant overlay label; retain play button and original commercial.
- [ ] Verify new CI and deployment.

## Batch 08.2

- [x] Reuse eight uploaded WebP assets with the existing taxonomy; preserve source provenance.
- [x] Add image-led homepage/alias and Options cards, partner gallery and actual eight-image ZIP.
- [x] Update existing campaign registry, responsive CSS and automated tests.
- [ ] Confirm CI and production deployment; independently measure live browser performance and accessibility after release.

## Batch 08.2C

- [x] Inspect previous CI: 45 unit tests passed, including exact ZIP bytes and CRC; browser regression failed at premature/failed image decode. All eight WebP headers and dimensions are structurally valid; actual decode failure cause not conclusively established.
- [x] Improve existing partner gallery with quickstart, previews, category-specific captions and copy controls, retaining original downloads and PCC links.
- [x] Strengthen browser checks to await actual image load before decode with route/asset diagnostics, verify all nine downloaded files byte-for-byte, exercise clipboard.
- [ ] Verify revised CI and production; authenticated live Link Studio access and live browser acceptance remain separate.
