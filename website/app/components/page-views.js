// Only the public pages in the sitemap. Keep TestFlight, 404s and previews out.
const origin = "https://frame.jenny.media";
const pages = new Set(["/", "/support", "/privacy", "/terms"]);
let lastPath;

export function recordPage(path) {
  if (path === lastPath) return;
  lastPath = path;
  if (window.location.origin !== origin || !pages.has(path)) return;
  // The SDK copies external referrers separately from the canonical page URL.
  if (document.referrer) {
    if (/[?#]/.test(document.referrer)) return;
    const source = new URL(document.referrer);
    if (source.origin !== origin && source.pathname !== "/") return;
  }

  if (!window.va) {
    window.va = (...args) => (window.vaq ??= []).push(args);
    window.va("beforeSend", (event) => {
      if (event.type !== "pageview") return null;
      const url = new URL(event.url);
      if (url.origin !== origin || !pages.has(url.pathname)) return null;
      return { ...event, url: origin + url.pathname };
    });
    const script = document.createElement("script");
    script.src = "/_vercel/insights/script.js";
    // Next's pathname hook handles both initial loads and client transitions.
    script.dataset.disableAutoTrack = "1";
    script.async = true;
    document.head.appendChild(script);
  }
  window.va("pageview", { path, route: path });
}
