import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${pathname}`, {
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
  assert.match(html, /SkyHorizon Initiative \| NAEC 治理入口與新能源航空 RWA 生態/);
  assert.match(html, /讓真實航空製造/);
  assert.match(html, /了解 NAEC/);
  assert.match(html, /查看白皮書/);
  assert.match(html, /BSC 測試網/);
  assert.match(html, /提交模擬認購/);
  assert.match(html, /首期唯一代幣/);
  assert.match(html, /研究模組 \/ 尚未發行/);
  assert.match(html, /class="global-header/);
  assert.match(html, /href="#product"/);
  assert.match(html, /href="#naec"/);
  assert.match(html, /href="#model"/);
  assert.match(html, /href="#technology"/);
  assert.match(html, /href="#subscribe"/);
  assert.match(html, /購買 NAEC/);
  assert.match(html, /發行準備/);
  assert.match(html, /首次認購/);
  assert.match(html, /生態驗證/);
  assert.match(html, /條件擴展/);
  assert.match(html, /從水面起航，讓下一代航空進入真實世界/);
  assert.match(html, /REAL-WORLD AIRCRAFT \/ AMPHIBIOUS PLATFORM/);
  assert.match(html, /href="https:\/\/x\.com\/SkyHorizon_web3"/);
  assert.match(html, /href="https:\/\/discord\.gg\/UAGmCbrEr"/);
  assert.match(html, /href="mailto:SkyHorizon\.web3@outlook\.com"/);
  assert.match(html, /target="_blank"/);
  assert.match(html, /rel="noopener noreferrer"/);
  assert.match(html, /<button[^>]*class="community-card"[^>]*>[\s\S]*?Telegram[\s\S]*?<\/button>/);
  assert.match(html, /首期唯一代幣/);
  assert.doesNotMatch(html, new RegExp(["N", "EAM"].join(""), "i"));
  assert.doesNotMatch(html, /99\.98%|THE THESIS|LIVE ASSET TELEMETRY/);
});

test("server-renders the complete public whitepaper", async () => {
  const response = await render("/whitepaper");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /SkyHorizon Initiative 白皮書 \| 航空製造 RWA 生態/);
  assert.match(html, /SKYHORIZON INITIATIVE \/ WEB3 WHITEPAPER/);
  assert.match(html, /基於 BSC 主鏈的航空製造 RWA 數字資產生態/);
  assert.match(html, /NAEC 代幣經濟與生態規劃/);
  assert.match(html, /碳中和與碳資產研究模組/);
  assert.match(html, /能源與算力協同研究模組/);
  assert.match(html, /附錄：六大核心專利創新/);
  assert.match(html, /NAEC 代幣分配/);
  assert.match(html, /NAEC 十年通縮路徑/);
  assert.equal((html.match(/class="whitepaper-figure"/g) ?? []).length, 6);
  assert.equal((html.match(/data-whitepaper-section="true"/g) ?? []).length, 13);
  assert.doesNotMatch(html, /Whitepaper V[12]\.0|SK-202608|機密檔/);
  assert.match(html, /class="global-header/);
  assert.match(html, /href="\/#product"/);
  assert.match(html, /href="\/#subscribe"/);
});

test("keeps the required architecture, brand boundary and optimized visual assets", async () => {
  const [page, hero, header, amphibious, flywheel, subscription, community, layout, locales, v2, whitepaper] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/HeroMotion.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/SiteHeader.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/AmphibiousShowcase.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/AssetFlywheel.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/SubscriptionDemo.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/CommunityFooter.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/LocaleProvider.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/content/v2.ts", import.meta.url), "utf8"),
    readFile(new URL("../app/components/WhitepaperPageClient.tsx", import.meta.url), "utf8"),
  ]);

  assert.match(page, /<HeroMotion \/>/);
  assert.match(page, /<AmphibiousShowcase \/>/);
  assert.match(page, /<AssetFlywheel \/>/);
  assert.match(page, /<SubscriptionDemo \/>/);
  assert.match(hero, /useScroll/);
  assert.match(hero, /useMotionValue/);
  assert.match(hero, /useReducedMotion/);
  assert.doesNotMatch(hero, /className="site-header"/);
  assert.match(header, /SkyHorizon Initiative home/);
  assert.match(header, /skyhorizon-logo\.png/);
  assert.match(header, /IntersectionObserver/);
  assert.match(header, /window\.scrollY > 48/);
  assert.match(header, /document\.body\.style\.overflow = "hidden"/);
  assert.match(header, /event\.key === "Escape"/);
  assert.match(header, /event\.key !== "Tab"/);
  assert.match(amphibious, /useReducedMotion/);
  assert.match(amphibious, /useScroll/);
  assert.match(amphibious, /skyhorizon-amphibious-flight\.webp/);
  assert.match(amphibious, /skyhorizon-amphibious-detail\.webp/);
  assert.equal((locales.match(/"flight\.title"/g) ?? []).length, 7);
  assert.match(flywheel, /useScroll/);
  assert.match(subscription, /eth_requestAccounts/);
  assert.match(subscription, /wallet_switchEthereumChain/);
  assert.doesNotMatch(
    subscription,
    /method:\s*["'](?:eth_sendTransaction|eth_sendRawTransaction|eth_signTransaction)["']|transferFrom\s*\(/,
  );
  assert.match(layout, /SkyHorizon Initiative \| NAEC 治理入口與新能源航空 RWA 生態/);
  assert.match(subscription, /SKY-DEMO-/);
  assert.match(community, /https:\/\/x\.com\/SkyHorizon_web3/);
  assert.match(community, /https:\/\/discord\.gg\/UAGmCbrEr/);
  assert.match(community, /mailto:/);
  assert.match(community, /SkyHorizon\.web3@outlook\.com/);
  assert.match(community, /rel="noopener noreferrer"/);
  assert.equal((community.match(/\n    open:/g) ?? []).length, 7);
  assert.equal((community.match(/\n    emailAction:/g) ?? []).length, 7);
  assert.equal((v2.match(/\n    hero: \{ label:/g) ?? []).length, 7);
  assert.match(v2, /Research module \/ Not issued/);
  assert.match(whitepaper, /\/whitepaper|whitepaper-page/);
  assert.match(whitepaper, /IntersectionObserver/);
  assert.match(whitepaper, /showModal/);
  assert.match(whitepaper, /whitepaper-section-select/);
  assert.doesNotMatch(whitepaper, /whitepaper-header/);
  assert.match(layout, /<SiteHeader \/>/);
  assert.equal((locales.match(/"nav\.primaryLabel"/g) ?? []).length, 7);
  assert.doesNotMatch(`${page}${hero}${header}${subscription}${community}${layout}${locales}${v2}${whitepaper}`, new RegExp(["N", "EAM"].join(""), "i"));

  await Promise.all([
    access(new URL("../public/skyhorizon-aircraft-cutout.webp", import.meta.url)),
    access(new URL("../public/skyhorizon-cloud-flight.webp", import.meta.url)),
    access(new URL("../public/skyhorizon-carbon-dna.webp", import.meta.url)),
    access(new URL("../public/skyhorizon-global-routes.webp", import.meta.url)),
    access(new URL("../public/skyhorizon-logo.png", import.meta.url)),
    access(new URL("../public/skyhorizon-amphibious-flight.webp", import.meta.url)),
    access(new URL("../public/skyhorizon-amphibious-detail.webp", import.meta.url)),
    access(new URL("../public/favicon.png", import.meta.url)),
    access(new URL("../public/og.png", import.meta.url)),
    access(new URL("../public/whitepaper/rwa-ecosystem.webp", import.meta.url)),
    access(new URL("../public/whitepaper/contract-security.webp", import.meta.url)),
    access(new URL("../public/whitepaper/iot-pipeline.webp", import.meta.url)),
    access(new URL("../public/whitepaper/naec-burn-path.webp", import.meta.url)),
    access(new URL("../public/whitepaper/asset-loop.webp", import.meta.url)),
    access(new URL("../public/whitepaper/legal-structure.webp", import.meta.url)),
  ]);

  const localeFiles = ["zh-CN", "zh-Hant", "en", "ko", "ja", "vi", "ur"];
  for (const locale of localeFiles) {
    const document = JSON.parse(await readFile(new URL(`../app/content/whitepaper/locales/${locale}.json`, import.meta.url), "utf8"));
    assert.equal(document.sections.length, 13);
    assert.equal(document.sections.flatMap((section) => section.blocks).filter((block) => block.type === "figure").length, 6);
    assert.equal(document.sections.flatMap((section) => section.blocks).filter((block) => block.type === "table").length, 2);
    assert.doesNotMatch(JSON.stringify(document), /Whitepaper V[12]\.0|SK-202608|機密檔/);
  }
});
