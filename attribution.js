/* Browser-safe Tally URL builder. No cookies, secrets, storage, or network calls. */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.FundingAttribution = api;
})(typeof window !== "undefined" ? window : null, function () {
  "use strict";

  const BASE_URL = "https://tally.so/embed/w4R2Ad?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1";
  const STUDIO_SLUG = /^p-[0-9a-f]{32}$/;
  const UTM_FIELDS = ["utm_source", "utm_medium", "utm_campaign", "utm_content"];
  const SAFE_UTM = /^[a-zA-Z0-9][a-zA-Z0-9 _.:/@+-]*$/;

  function singleValue(params, key) {
    const values = params.getAll(key);
    return values.length === 1 ? values[0] : null;
  }

  function verifiedShapeSlug(params) {
    // This is syntax validation ONLY. Partner ownership is verified server-side in PCC.
    const referral = singleValue(params, "referral_code");
    const ref = singleValue(params, "ref");
    if (params.has("referral_code") && params.getAll("referral_code").length !== 1) return null;
    if (params.has("ref") && params.getAll("ref").length !== 1) return null;
    const slug = referral || ref || "";
    if (referral && ref && referral !== ref) return null;
    return STUDIO_SLUG.test(slug) ? slug : null;
  }

  function buildEmbedUrl(pageUrl) {
    const page = new URL(pageUrl);
    const params = page.searchParams;
    const embed = new URL(BASE_URL);
    const studio = verifiedShapeSlug(params);
    if (studio) embed.searchParams.set("referral_code", studio);

    for (const name of UTM_FIELDS) {
      const raw = singleValue(params, name);
      if (raw !== null && raw.length > 0 && raw.length <= 100 && SAFE_UTM.test(raw)) {
        embed.searchParams.set(name, raw);
      }
    }
    return embed.toString();
  }

  function buildFullFormUrl(pageUrl) {
    const url = new URL(buildEmbedUrl(pageUrl));
    url.pathname = "/r/w4R2Ad";
    for (const key of ["alignLeft", "hideTitle", "transparentBackground", "dynamicHeight"]) {
      url.searchParams.delete(key);
    }
    return url.toString();
  }

  return { buildEmbedUrl, buildFullFormUrl, verifiedShapeSlug };
});
