/* Load Tally's supported iframe-resizer for a pinned direct-source embed.
 * The direct `src` is built by attribution.js; never use `data-tally-src`, which
 * makes Tally automatically forward the page URL and query parameters.
 */
(function (root, factory) {
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.FundingEmbedResize = api;
})(typeof window !== "undefined" ? window : null, function (root) {
  "use strict";

  const TALLY_ORIGIN = "https://tally.so";
  const TALLY_WIDGET_URL = "https://tally.so/widgets/embed.js";

  function isTrustedFrame(frame, formId) {
    if (!frame || !/^[A-Za-z0-9]+$/.test(formId || "")) return false;
    if (typeof frame.hasAttribute === "function" && frame.hasAttribute("data-tally-src")) return false;

    try {
      const url = new URL(frame.src);
      return url.origin === TALLY_ORIGIN &&
        url.pathname === "/embed/" + formId &&
        url.searchParams.get("dynamicHeight") === "1";
    } catch (_) {
      return false;
    }
  }

  function initialize(frame, formId) {
    if (!isTrustedFrame(frame, formId)) return false;

    const doc = frame.ownerDocument || root?.document;
    const win = doc?.defaultView || root;
    if (!doc?.head || !win) return false;

    frame.dataset.resizeState = "fallback";
    const observer = typeof win.MutationObserver === "function"
      ? new win.MutationObserver(function () {
          if (frame.dataset.tallyEmbedWidgetInitialized === "1" && frame.style.height) {
            frame.dataset.resizeState = "dynamic";
          }
        })
      : null;
    observer?.observe(frame, { attributes: true, attributeFilter: ["style", "data-tally-embed-widget-initialized"] });

    function initializeTallyRuntime() {
      if (typeof win.Tally?.loadEmbeds === "function") win.Tally.loadEmbeds();
      if (frame.dataset.tallyEmbedWidgetInitialized === "1" && frame.style.height) {
        frame.dataset.resizeState = "dynamic";
      }
    }

    let script = doc.querySelector("script[data-funding-tally-runtime]");
    if (script) {
      if (script.dataset.loaded === "1") initializeTallyRuntime();
      else script.addEventListener("load", initializeTallyRuntime, { once: true });
      return true;
    }

    script = doc.createElement("script");
    script.src = TALLY_WIDGET_URL;
    script.async = true;
    script.referrerPolicy = "no-referrer";
    script.dataset.fundingTallyRuntime = "1";
    script.addEventListener("load", function () {
      script.dataset.loaded = "1";
      initializeTallyRuntime();
    }, { once: true });
    script.addEventListener("error", function () {
      frame.dataset.resizeState = "fallback";
    }, { once: true });
    doc.head.appendChild(script);
    return true;
  }

  return { initialize, isTrustedFrame };
});
