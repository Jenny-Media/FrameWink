import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { recordPage } from "../app/components/page-views.js";

test("only public production paths are counted once per navigation", (t) => {
  const scripts = [];
  const origin = "https://frame.jenny.media";
  globalThis.window = { location: new URL("https://preview.vercel.app/") };
  globalThis.document = {
    referrer: "",
    createElement: () => ({ dataset: {} }),
    head: { appendChild: script => scripts.push(script) },
  };
  t.after(() => {
    delete globalThis.window;
    delete globalThis.document;
  });
  recordPage("/");
  window.location = new URL(origin + "/beta");
  recordPage("/beta");
  recordPage("/unknown");
  document.referrer = origin + "/?private=yes";
  recordPage("/terms");
  assert.equal(scripts.length, 0);
  document.referrer = "";
  window.location = new URL(origin + "/?private=value#features");
  for (const path of ["/", "/", "/support", "/beta", "/support", "/privacy", "/terms", "/"]) {
    recordPage(path);
  }
  assert.equal(scripts.length, 1);
  assert.equal(scripts[0].src, "/_vercel/insights/script.js");
  assert.equal(scripts[0].dataset.disableAutoTrack, "1");
  const [[action, filter], ...views] = window.vaq;
  assert.equal(action, "beforeSend");
  assert.deepEqual(views, ["/", "/support", "/support", "/privacy", "/terms", "/"]
    .map(path => ["pageview", { path, route: path }]));
  assert.equal(filter({ type: "pageview", url: window.location.href }).url, origin + "/");
  assert.equal(filter({ type: "pageview", url: origin + "/beta" }), null);
  assert.equal(filter({ type: "event" }), null);
});

test("external paths are excluded while ordinary referrals count", t => {
  const origin = "https://frame.jenny.media";
  const scripts = [];
  globalThis.window = { location: new URL(origin) };
  globalThis.document = {
    referrer: "https://search.example/inbox/123",
    createElement: () => ({ dataset: {} }),
    head: { appendChild: script => scripts.push(script) },
  };
  t.after(() => {
    delete globalThis.window;
    delete globalThis.document;
  });
  recordPage("/support");
  recordPage("/privacy");
  document.referrer = origin + ".example/private";
  recordPage("/terms");
  assert.equal(scripts.length, 0);
  document.referrer = "https://search.example/";
  recordPage("/");
  document.referrer = origin + "/privacy";
  recordPage("/support");
  assert.equal(scripts.length, 1);
  assert.deepEqual(window.vaq.slice(1).map(([, view]) => view.path), ["/", "/support"]);
});

test("the layout mounts analytics once and the setup links are visible in the page markup", async () => {
  const read = file => readFile(new URL("../app/" + file, import.meta.url), "utf8");
  const layout = await read("layout.tsx");
  assert.equal(layout.match(/<SiteAnalytics \/>/g)?.length, 1);
  assert.match(layout, /referrer: "strict-origin"/);
  const steps = (await read("page.tsx")).split('id="how-it-works"')[1].split("</section>")[0];
  assert.ok(steps.includes('href="https://jenny.media/en/apps/guides/turn-old-ipad-into-private-photo-frame/"'));
  assert.ok(steps.includes('href="https://jenny.media/en/apps/tools/ipad-photo-frame-selector/"'));
  assert.match(await read("privacy/page.tsx"), /Vercel Web Analytics/);
});
