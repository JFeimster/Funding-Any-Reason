# Application UX — Batch 07

## Live Tally resize acceptance

Production Tally form `w4R2Ad` was advanced across multiple pages with synthetic non-identifying choices. The application was not submitted. A shape-only message observer recorded no field answers or applicant data.

Observed cross-origin message structures from `https://tally.so`:

- `Tally.FormPageView`: payload keys `formId`, `page`.
- `Tally.CheckElementViewport`: payload keys `elementHeight`, `elementOffsetLeft`, `elementOffsetTop`, `elementWidth`, `requestId`.
- Tally's official embed script uses the iFrameResizer (`iFrameSizer`) protocol for dynamic height on the existing direct `src` iframe. The old `Tally.FormHeight` listener therefore did not match the live protocol.

The guarded initializer accepts only the exact `https://tally.so/embed/w4R2Ad?...dynamicHeight=1` iframe and rejects `data-tally-src` to prevent Tally's automatic query forwarding. It loads the official `https://tally.so/widgets/embed.js`; the live test observed the iframe grow with page content to approximately 219, 439, and 694 CSS pixels. CSS fallback and full-screen link remain in place if the official script fails. No applicant field values are read or logged.

## Attribution and destinations

The existing attribution builder continues to allowlist PCC referral identity and approved UTM fields. Unknown/conflicting fields are stripped or rejected by the existing builder. Do not infer partner identity from an arbitrary query parameter. Distilled Go source rewrites the canonical root destination with only its resolved `referral_code` value.

The latest PCC production registry row confirms the site destination is active, approved, public, and verified but marks it `referral_candidate=false`. The existing tracking-link resolver increments its request counter, so no tracked production redirect was fired during read-only acceptance. Root remains the existing application; campaign discovery is `/explore/`.

No Tally settings, form, partner identity, tracked destination, or portal intake behavior changed. No applicant was submitted.

## Embedding and accessibility

Live response headers did not include `X-Frame-Options` or a restrictive `Content-Security-Policy` on the accepted pages. A cross-origin parent-frame acceptance check is recorded in the Batch 07 release entry after cutover. Root and standalone embed now provide a visible-on-focus “Skip to application form” link; campaign routes retain “Skip to content”.

Tally custom CSS and custom-domain code injection may theme the hosted form, but no form/domain changes are authorized as part of this batch. Keep the existing form theme inside the Capital Signal wrapper.
