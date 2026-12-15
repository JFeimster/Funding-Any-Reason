# Production readiness — Batch 07

Acceptance date: December 15, 2026. Baseline: `f797ab7a96d0ad981a70c273b3f0cecbdc226037`.

## Live acceptance

- [x] Production root, `/apply/`, `/embed/`, `/explore/`, `/options/`, and `/partners/` returned successfully. Root and `/embed/` still use the canonical Tally form `w4R2Ad`; the branded application also uses that form. Application remains `noindex,follow`.
- [x] Captured actual Tally messages while advancing synthetic non-identifying answers through multiple form pages. Observed `Tally.FormPageView` (`formId`, `page`) and `Tally.CheckElementViewport` (`elementHeight`, `elementOffsetLeft`, `elementOffsetTop`, `elementWidth`, `requestId`). No answers were logged and the form was not submitted.
- [x] Confirmed protocol mismatch: production pages listened for `Tally.FormHeight`, which the live form did not send. Tally's official `widgets/embed.js` initializes the iframe-resizer protocol for a direct canonical embed. Injecting that official runtime into the live widget made actual iframe height track form pages (about 219, 439, and 694 CSS pixels); page-three content no longer overflowed the frame. Source now loads the official runtime through a guarded canonical-frame initializer and retains the fixed-height fallback on load failure.
- [x] Restored keyboard skip links on the legacy root and standalone embed. Marketing pages already exposed a skip link, one `h1`, one `main`, labeled navigation, and loaded images in the inspected live page.
- [x] Production metadata verified: marketing canonical URLs are `/explore/`, `/options/`, `/partners/`; sitemap includes those indexable pages only. `/apply/` and `/embed/` remain utility routes; root is not added to the sitemap. No URL alias or redirect was introduced.
- [x] Reviewed source measurement contract and Vercel project metadata. The project details API did not expose an Analytics setting. No provider loader, external analytics dispatch, or paid service was added/enabled; event code remains local CustomEvents only.
- [x] Read latest PCC registry revision `funding-widget-promotion-2026-12-15` (2026-12-15 09:34 UTC). The production project is listed active, approved, public, and verified; `referral_candidate=false`. Existing active studio tracked links and their destination records were inspected read-only. Distilled Go source retains the root URL `referral_code` rewrite contract.
- [ ] Live tracked redirect not invoked: the existing PCC resolver increments `tracking_links.metadata.redirect_requests` on successful resolution. Avoiding that external record mutation was required by Batch 07. Compatibility is supported by read-only registry/source inspection; live redirect behavior remains unexercised.
- [ ] Root homepage cutover not performed. Since approved partner links resolve to the root application and the PCC entry is not a referral candidate, the original compact application remains the compatible root destination. Campaign remains at `/explore/`.
- [x] Live performance spot check on `/explore/`: navigation reported DOMContentLoaded ~203 ms, load ~216 ms, transfer size 300 bytes (browser timing field), 9 resource entries, 1 `h1`, 1 `main`, and no horizontal overflow at observed viewport. This is a browser timing spot check, not a Lighthouse/Core Web Vitals report.
- [ ] A formal automated accessibility audit and Core Web Vitals/Lighthouse run were not available in the live browser path; the live semantic/keyboard checks above are the recorded acceptance evidence.

## Regression and cutover

- [x] `node --test tests/*.test.cjs`: 35 passed, 0 failed.
- [x] `node tests/browser-smoke.cjs`: passed across 320/390/768/1440 viewports. Tally and video are simulated in this regression suite; live Tally evidence is recorded separately above.
- [ ] Commit, push to `main`, existing GitHub Actions run, Vercel deployment, and production post-deploy verification are recorded in the release entry after completion.

No application was submitted. No Tally configuration, PCC records, partner identity, destination contracts, intake infrastructure, database, deployment project, or analytics service was changed. Existing rollback deployment remains available through Vercel history.
