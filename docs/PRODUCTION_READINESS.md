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
- [x] Live tracked redirect not invoked: the existing PCC resolver increments `tracking_links.metadata.redirect_requests` on successful resolution. Avoiding that external record mutation was required by Batch 07. Compatibility is supported by read-only registry/source inspection; live redirect behavior remains unexercised.
- [ ] Root homepage cutover not performed. Since approved partner links resolve to the root application and the PCC entry is not a referral candidate, the original compact application remains the compatible root destination. Campaign remains at `/explore/`.
- [x] Live performance spot check on `/explore/`: navigation reported DOMContentLoaded ~203 ms, load ~216 ms, transfer size 300 bytes (browser timing field), 9 resource entries, 1 `h1`, 1 `main`, and no horizontal overflow at observed viewport. This is a browser timing spot check, not a Lighthouse/Core Web Vitals report.
- [x] Cross-origin parent check: a temporary `http://127.0.0.1` parent embedded production `/embed/`. The child and canonical Tally form loaded; iframe height changed dynamically. Only `utm_source=Batch07` and `utm_medium=partner` reached Tally; `referral_code` and `email` were stripped. The outer document could not read the cross-origin child DOM, as expected.
- [x] Production accessibility spot check: AX tree exposed the skip link, one page `h1`, one `main`, main navigation, form title, and form controls on `/explore/`, `/apply/`, and `/embed/`. Keyboard bypass link is now present on root and standalone embed. This is a focused browser inspection, not a full axe conformance audit.
- [x] Production performance spot check on `/explore/`: DOMContentLoaded 160 ms, load 161 ms, 300-byte document transfer timing field, 9 resource entries; the hero image and visible brand images were loaded; document width 1265px at 1280px viewport (no horizontal overflow). This is a browser timing spot check, not a Lighthouse/Core Web Vitals report.

- [x] Lighthouse 12.6 mobile audit of live `/explore/` before optimization: accessibility 100, performance 75, LCP 12.37 s, CLS 0. The 2.16 MB hero image was the LCP element. A 150 KB WebP derivative with PNG fallback was added; a local Lighthouse run measured accessibility 100, performance 91, LCP 3.46 s, CLS 0. Results are lab measurements on different origins and are not field Core Web Vitals.

## Regression and cutover

- [x] `node --test tests/*.test.cjs`: 36 passed, 0 failed after image optimization.
- [x] `node tests/browser-smoke.cjs`: passed across 320/390/768/1440 viewports. Tally and video are simulated in this regression suite; live Tally evidence is recorded separately above.
- [x] Commit `f6c2d391d096d852bd9d39a3529014e6d003d80c` pushed to `main`. Existing GitHub Actions run #17 succeeded. Existing Vercel project deployment `dpl_8MNVDfkrpZtxtfiQAMq7k1cKdjTp` is `READY`; production routes, sitemap and robots returned HTTP 200 after deployment.

No application was submitted. No Tally configuration, PCC records, partner identity, destination contracts, intake infrastructure, database, deployment project, or analytics service was changed. Existing rollback deployment remains available through Vercel history.

## Batch 07.1 — Root migration

Batch 07 evidence above describes the previous release, not the new root. Baseline 74a1283fa095912dfe5e5d183cf98a9655a2db9c. New compatibility checks cover ordinary root, valid-shaped tracked root, invalid claims, cross-origin framed root, and the canonical alias with simulated Tally. Actual post-cutover live Tally/redirect behavior is separate from regression checks. The previously accepted canonical embed runtime and attribution sanitizer are unchanged. No external resolver called and no application submitted.
