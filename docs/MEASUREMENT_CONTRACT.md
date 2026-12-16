# Measurement contract — Batch 05

The existing Vercel project details do not expose an enabled Web Analytics setting. No analytics loader, provider account, paid service, storage, endpoint or external dispatch has been enabled. Vercel Web Analytics is the preferred future sink if its existing configuration, budget and privacy settings are confirmed. See https://vercel.com/docs/analytics/quickstart and https://vercel.com/docs/analytics/limits-and-pricing. The static browser script emits funding:measurement CustomEvents only; without an approved listener they are not collected or persisted. Do not mistake event instrumentation for live reporting.

Event detail is restricted to fixed name, page and optional enumerated category. Never include query strings, referral tokens, arbitrary URLs, applicant information, amounts, form answers, cookies or persistent IDs. No instrumentation inside Tally or the compact embed. Root and /explore/ share the existing explore page identifier; redirecting legacy root traffic is excluded. Future adapter must also strip query/referrer data and honor applicable privacy choices before network transmission. Do not add automatic provider tracking without reviewing cost and configuration.

| Event | Meaning |
|---|---|
| page_view | Marketing or branded application page rendered |
| application_cta | Click to branded application, NOT a form start |
| funding_category / funding_filter | Discovery interaction |
| video_intent | Click to play, NOT verified playback |
| partner_enrollment_click / link_studio_click | Outbound intent |
| embed_preview_click / embed_copy_intent / asset_download | Distribution interaction, not confirmed copy/download |
| full_form_click | Open full form intent |

Actual form starts remain unavailable until a verified Tally signal is supported. Verified submissions are owned by the Portal signed intake. PCC/Distilled Go owns redirect counts and partner identity; verified link is not verified click (see Portal lib/funding-partner-attribution.ts). Approvals and funded transactions require authoritative downstream records. Aggregate channel reporting should use canonical sanitized campaign attribution and operational records, not browser guesses. Never join anonymous browser events to applicants without an approved privacy-safe contract.

SEO: /, /options/, /partners/ are the indexable marketing routes in the sitemap; /explore/ canonicalizes to root. /apply/ and /embed/ are utility routes with noindex,follow. Do not block noindex pages in robots.txt. Canonicals contain no attribution parameters. Revisit sitemap and redirects when root migration is approved. Structured data describes pages and publisher, not loan offers or approval claims.

Batch 07.2: local page identifiers include how-it-works, faq and about. Both homepage video buttons emit video_intent; no playback confirmation or external collection. Sitemap additionally includes the three new marketing pages.
