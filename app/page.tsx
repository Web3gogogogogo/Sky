"use client";

import Image from "next/image";
import AssetFlywheel, { type AssetUnit } from "./components/AssetFlywheel";
import HeroMotion from "./components/HeroMotion";
import SubscriptionDemo from "./components/SubscriptionDemo";
import { useLocale } from "./components/LocaleProvider";
import CommunityFooter from "./components/CommunityFooter";
import AmphibiousShowcase from "./components/AmphibiousShowcase";

const assetUnits: AssetUnit[] = [
  {
    symbol: "PWR",
    name: "綠電權益",
    unit: "1 kWh",
    detail: "錨定可驗證綠色電力生產權，連接製造、VPP 與鏈上能源市場。",
  },
  {
    symbol: "COMP",
    name: "算力期貨",
    unit: "GPU / ASIC",
    detail: "將閒置清潔能源轉化為可計量算力，協調能源供給與計算需求。",
  },
  {
    symbol: "CARB",
    name: "碳資產",
    unit: "1 tCO₂e",
    detail: "錨定核證減排量，為飛機製造建立可追溯、可交易的碳帳本。",
  },
  {
    symbol: "ORDR",
    name: "訂單收益權",
    unit: "Aircraft RWA",
    detail: "錨定飛機銷售合約收益，支持合規融資與透明分配。",
  },
];

const milestones = [
  {
    time: "M1-M6",
    title: "建立信任",
    detail: "搭建核心合約與合規基礎，完成 NAEC 初始生態建設。",
  },
  {
    time: "M7-M18",
    title: "資產上鏈",
    detail: "推動訂單、綠電、碳信用與算力資產進入可驗證系統。",
  },
  {
    time: "M19-M36",
    title: "全球擴展",
    detail: "連接跨區域合規市場，逐步形成生態自持續能力。",
  },
];

const hubs = [
  ["PAKISTAN", "製造與資產源頭"],
  ["SINGAPORE", "亞太合規連接"],
  ["HONG KONG", "國際資本通道"],
  ["DUBAI", "中東市場樞紐"],
];

export default function Home() {
  const { t } = useLocale();
  return (
    <main>
      <HeroMotion />

      <section className="product-overview" id="product">
        <div className="shell product-overview-grid">
          <header>
            <p className="statement-line">{t("product.eyebrow")}</p>
            <h2>{t("product.title")}</h2>
            <p>{t("product.copy")}</p>
          </header>
          <div className="product-pillars">
            {[
              ["01", "product.manufacturing", "product.manufacturingCopy"],
              ["02", "product.verification", "product.verificationCopy"],
              ["03", "product.liquidity", "product.liquidityCopy"],
            ].map(([number, title, copy]) => (
              <article key={number}><span>{number}</span><div><h3>{t(title)}</h3><p>{t(copy)}</p></div></article>
            ))}
          </div>
        </div>
      </section>

      <AmphibiousShowcase />

      <section className="manifesto">
        <div className="shell manifesto-grid">
          <div>
            <p className="manifesto-lead">{t("manifesto.lead")}</p>
            <h2>
              {t("manifesto.title")}
              <br />
              <span>{t("manifesto.titleAccent")}</span>
            </h2>
          </div>
          <div className="manifesto-copy">
            <p>
              {t("manifesto.copy")}
            </p>
            <div className="project-facts">
              <div>
                <span>資產與生態代幣</span>
                <strong>5</strong>
              </div>
              <div>
                <span>核心技術方向</span>
                <strong>6</strong>
              </div>
              <div>
                <span>規劃落地週期</span>
                <strong>36M</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <AssetFlywheel assets={assetUnits} />

      <SubscriptionDemo />

      <section className="technology" id="technology">
        <div className="shell technology-grid">
          <div className="technology-copy">
            <p className="statement-line">{t("tech.eyebrow")}</p>
            <h2>{t("tech.title")}</h2>
            <p>{t("tech.copy")}</p>
            <div className="technology-notes">
              <div>
                <strong>身份</strong>
                <span>零部件級鏈上身份</span>
              </div>
              <div>
                <strong>驗證</strong>
                <span>生產數據多層校驗</span>
              </div>
              <div>
                <strong>合規</strong>
                <span>CBAM 數據介面</span>
              </div>
            </div>
          </div>

          <figure className="industrial-figure">
            <Image
              alt="新能源飛機碳纖維部件與感測追蹤細節"
              height={1050}
              sizes="(max-width: 900px) 100vw, 58vw"
              src="/neam-carbon-dna.webp"
              unoptimized
              width={1400}
            />
            <figcaption>
              <span>材料身份</span>
              <strong>鏈上可驗證</strong>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="roadmap shell" id="roadmap">
        <header className="roadmap-heading">
          <p className="statement-line">{t("roadmap.eyebrow")}</p>
          <h2>{t("roadmap.title")}</h2>
          <p>{t("roadmap.copy")}</p>
        </header>

        <div className="runway">
          {milestones.map((milestone) => (
            <article key={milestone.title}>
              <time>{milestone.time}</time>
              <h3>{milestone.title}</h3>
              <p>{milestone.detail}</p>
            </article>
          ))}
        </div>
        <p className="forecast-note">
          項目披露中的階段與週期為白皮書規劃目標，不代表收益承諾。實際進度受監管、製造與市場條件影響。
        </p>
      </section>

      <section className="global-section">
        <Image
          alt=""
          className="global-background"
          fill
          sizes="100vw"
          src="/neam-global-routes.webp"
          unoptimized
        />
        <div aria-hidden="true" className="global-overlay" />
        <div className="shell global-content">
          <div>
            <p className="statement-line">{t("global.eyebrow")}</p>
            <h2>{t("global.title")}</h2>
            <p>{t("global.copy")}</p>
          </div>
          <div className="hubs" aria-label="全球市場樞紐">
            {hubs.map(([city, role]) => (
              <div key={city}>
                <strong>{city}</strong>
                <span>{role}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="shell contact-inner">
          <p>{t("contact")}</p>
          <a href="#top">
            {t("back")} <span aria-hidden="true">↑</span>
          </a>
        </div>
      </section>
      <CommunityFooter />
    </main>
  );
}
