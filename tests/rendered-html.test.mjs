import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html", host: "localhost" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the SkyHorizon Initiative cinematic landing page", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /SkyHorizon Initiative \| NEAM RWA 基礎設施/);
  assert.match(html, /讓未來航空/);
  assert.match(html, /探索資產模型/);
  assert.match(html, /RWA 認購/);
  assert.match(html, /BSC 測試網/);
  assert.match(html, /提交模擬認購/);
  assert.match(html, /項目披露/);
  assert.match(html, /我的資產/);
  assert.match(html, /邀請中心/);
  assert.match(html, /建立信任/);
  assert.match(html, /資產上鏈/);
  assert.match(html, /全球擴展/);
  assert.match(html, /從水面起航，讓下一代航空進入真實世界/);
  assert.match(html, /REAL-WORLD AIRCRAFT \/ AMPHIBIOUS PLATFORM/);
  assert.doesNotMatch(html, /99\.98%|THE THESIS|LIVE ASSET TELEMETRY/);
});

test("keeps the required architecture, brand boundary and optimized visual assets", async () => {
  const [page, hero, amphibious, flywheel, subscription, layout, locales] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/HeroMotion.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/AmphibiousShowcase.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/AssetFlywheel.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/SubscriptionDemo.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/LocaleProvider.tsx", import.meta.url), "utf8"),
  ]);

  assert.match(page, /<HeroMotion \/>/);
  assert.match(page, /<AmphibiousShowcase \/>/);
  assert.match(page, /<AssetFlywheel assets=\{assetUnits\} \/>/);
  assert.match(page, /<SubscriptionDemo \/>/);
  assert.match(hero, /useScroll/);
  assert.match(hero, /useMotionValue/);
  assert.match(hero, /useReducedMotion/);
  assert.match(hero, /SkyHorizon Initiative home/);
  assert.match(hero, /skyhorizon-logo\.png/);
  assert.match(amphibious, /useReducedMotion/);
  assert.match(amphibious, /useScroll/);
  assert.match(amphibious, /skyhorizon-amphibious-flight\.webp/);
  assert.match(amphibious, /skyhorizon-amphibious-detail\.webp/);
  assert.equal((locales.match(/"flight\.title"/g) ?? []).length, 7);
  assert.match(flywheel, /useScroll/);
  assert.match(subscription, /eth_requestAccounts/);
  assert.match(subscription, /wallet_switchEthereumChain/);
  assert.doesNotMatch(subscription, /eth_sendTransaction|approve|transferFrom/);
  assert.match(layout, /SkyHorizon Initiative \| NEAM RWA 基礎設施/);
  assert.match(subscription, /NEAM-DEMO-/);
  assert.doesNotMatch(layout, /const title = "NEAM \|/);

  await Promise.all([
    access(new URL("../public/neam-aircraft-cutout.webp", import.meta.url)),
    access(new URL("../public/neam-cloud-flight.webp", import.meta.url)),
    access(new URL("../public/neam-carbon-dna.webp", import.meta.url)),
    access(new URL("../public/neam-global-routes.webp", import.meta.url)),
    access(new URL("../public/skyhorizon-logo.png", import.meta.url)),
    access(new URL("../public/skyhorizon-amphibious-flight.webp", import.meta.url)),
    access(new URL("../public/skyhorizon-amphibious-detail.webp", import.meta.url)),
    access(new URL("../public/favicon.png", import.meta.url)),
    access(new URL("../public/og.png", import.meta.url)),
  ]);
});
