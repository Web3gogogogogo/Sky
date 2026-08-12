"use client";

import Image from "next/image";
import { localeOptions, useLocale } from "./LocaleProvider";
import { whitepaperV2 } from "../content/v2";

const allocation = [
  ["40%", "COMMUNITY"],
  ["20%", "ECOSYSTEM"],
  ["10%", "CORE TEAM"],
  ["20%", "FIRST SUBSCRIPTION"],
  ["10%", "RESERVE"],
];

const burnPath = [10, 8.55, 7.32, 6.26, 5.36, 4.58, 3.92, 3.35, 2.87, 2.46, 2.1];

export default function WhitepaperPageClient() {
  const { locale, setLocale } = useLocale();
  const content = whitepaperV2[locale];
  return (
    <main className="whitepaper-page">
      <header className="whitepaper-header">
        <a className="brand" href="/" aria-label="SkyHorizon Initiative home">
          <Image alt="" height={40} priority src="/skyhorizon-logo.png" unoptimized width={69} />
          <span className="brand-name">SkyHorizon Initiative</span>
        </a>
        <div className="whitepaper-languages" aria-label="Language">
          {localeOptions.map((item) => <button aria-current={locale === item.code ? "true" : undefined} key={item.code} onClick={() => setLocale(item.code)} type="button">{item.short}</button>)}
        </div>
      </header>

      <section className="whitepaper-hero">
        <div className="whitepaper-hero-glow" aria-hidden="true" />
        <div>
          <p className="statement-line">{content.eyebrow}</p>
          <h1>{content.title}</h1>
          <p>{content.intro}</p>
          <span>{content.source}</span>
        </div>
      </section>

      <div className="whitepaper-layout">
        <aside className="whitepaper-toc">
          <strong>{content.tocLabel}</strong>
          <nav>{content.sections.map((section, index) => <a href={`#${section.id}`} key={section.id}><span>{String(index + 1).padStart(2, "0")}</span>{section.title}</a>)}</nav>
        </aside>

        <article className="whitepaper-article">
          {content.sections.map((section, index) => (
            <section id={section.id} key={section.id}>
              <header><span>{String(index + 1).padStart(2, "0")}</span><h2>{section.title}</h2></header>
              <p>{section.copy}</p>
              <ul>{section.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
              {section.id === "tokenomics" ? (
                <div className="whitepaper-data">
                  <div className="allocation-mini">{allocation.map(([value, label], itemIndex) => <div key={label}><i className={`allocation-dot allocation-dot-${itemIndex + 1}`} /><strong>{value}</strong><span>{label}</span></div>)}</div>
                  <div className="burn-chart" aria-label="Ten-year planned supply path">
                    {burnPath.map((value, year) => <div key={year}><span style={{ height: `${(value / 10) * 100}%` }} /><small>{year === 0 ? "GEN" : `Y${year}`}</small></div>)}
                  </div>
                </div>
              ) : null}
            </section>
          ))}

          <section className="whitepaper-faq">
            <header><span>FAQ</span><h2>{content.faqTitle}</h2></header>
            {content.faq.map((item) => <details key={item.title}><summary>{item.title}</summary><p>{item.copy}</p></details>)}
          </section>

          <div className="whitepaper-notice"><strong>IMPORTANT</strong><p>{content.notice}</p></div>
          <a className="whitepaper-back" href="/">← {content.back}</a>
        </article>
      </div>
    </main>
  );
}
