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

test("server-renders the NEAM cinematic landing page", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /NEAM \| 新能源飞机 RWA 基础设施/);
  assert.match(html, /让未来航空/);
  assert.match(html, /探索资产模型/);
  assert.match(html, /RWA认购/);
  assert.match(html, /BSC 测试网/);
  assert.match(html, /提交模拟认购/);
  assert.match(html, /项目披露/);
  assert.match(html, /我的资产/);
  assert.match(html, /邀请中心/);
  assert.match(html, /建立信任/);
  assert.match(html, /资产上链/);
  assert.match(html, /全球扩展/);
  assert.doesNotMatch(html, /99\.98%|THE THESIS|LIVE ASSET TELEMETRY/);
});

test("keeps the required architecture and optimized visual assets", async () => {
  const [page, hero, flywheel, subscription, layout] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/HeroMotion.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/AssetFlywheel.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/SubscriptionDemo.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
  ]);

  assert.match(page, /<HeroMotion \/>/);
  assert.match(page, /<AssetFlywheel assets=\{assetUnits\} \/>/);
  assert.match(page, /<SubscriptionDemo \/>/);
  assert.match(hero, /useScroll/);
  assert.match(hero, /useMotionValue/);
  assert.match(hero, /useReducedMotion/);
  assert.match(flywheel, /useScroll/);
  assert.match(subscription, /eth_requestAccounts/);
  assert.match(subscription, /wallet_switchEthereumChain/);
  assert.doesNotMatch(subscription, /eth_sendTransaction|approve|transferFrom/);
  assert.match(layout, /NEAM \| 新能源飞机 RWA 基础设施/);

  await Promise.all([
    access(new URL("../public/neam-aircraft-cutout.webp", import.meta.url)),
    access(new URL("../public/neam-cloud-flight.webp", import.meta.url)),
    access(new URL("../public/neam-carbon-dna.webp", import.meta.url)),
    access(new URL("../public/neam-global-routes.webp", import.meta.url)),
  ]);
});
