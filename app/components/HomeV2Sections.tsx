"use client";

import { motion, useReducedMotion } from "motion/react";
import { homeV2 } from "../content/v2";
import { useLocale } from "./LocaleProvider";

function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const reducedMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reducedMotion ? false : { opacity: 0, y: 28 }}
      transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
      viewport={{ amount: 0.18, once: true }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
    >
      {children}
    </motion.div>
  );
}

export function PositioningSection() {
  const { locale } = useLocale();
  const content = homeV2[locale].positioning;
  return (
    <section className="v2-positioning" id="product">
      <div className="shell">
        <Reveal className="v2-heading">
          <p className="statement-line">{content.eyebrow}</p>
          <h2>{content.title}</h2>
          <p>{content.copy}</p>
        </Reveal>
        <div className="v2-fact-grid">
          {content.facts.map((fact, index) => (
            <Reveal className="v2-fact" key={fact.title}>
              <span>0{index + 1}</span>
              <h3>{fact.title}</h3>
              <p>{fact.copy}</p>
            </Reveal>
          ))}
        </div>
        <p className="v2-disclosure">{content.estimate}</p>
      </div>
    </section>
  );
}

export function TokenEconomySection() {
  const { locale } = useLocale();
  const content = homeV2[locale].token;
  const allocation = [40, 20, 10, 20, 10];
  return (
    <section className="v2-token" id="naec">
      <div className="shell v2-token-grid">
        <Reveal className="v2-heading">
          <p className="statement-line">{content.eyebrow}</p>
          <h2>{content.title}</h2>
          <p>{content.copy}</p>
          <div className="v2-token-stats">
            <div><strong>1B</strong><span>{content.supply}</span></div>
            <div><strong>210M</strong><span>{content.terminal}</span></div>
            <div><strong>79%</strong><span>{content.burn}</span></div>
          </div>
        </Reveal>
        <Reveal className="v2-token-panel">
          <div className="naec-orbit" aria-hidden="true"><span>NAEC</span></div>
          <div className="v2-benefits">
            {content.benefits.map((benefit) => <article key={benefit.title}><h3>{benefit.title}</h3><p>{benefit.copy}</p></article>)}
          </div>
        </Reveal>
      </div>
      <div className="shell allocation-block">
        <div className="allocation-bar" aria-label={content.distribution.join("; ")}>
          {allocation.map((value, index) => <span key={`${value}-${index}`} style={{ flexBasis: `${value}%` }} />)}
        </div>
        <div className="allocation-legend">
          {content.distribution.map((label, index) => <div key={label}><i className={`allocation-dot allocation-dot-${index + 1}`} />{label}</div>)}
        </div>
        <p className="v2-disclosure">{content.notice}</p>
      </div>
    </section>
  );
}

export function TechnologySection() {
  const { locale } = useLocale();
  const content = homeV2[locale].technology;
  return (
    <section className="v2-technology" id="technology">
      <div className="shell v2-split-heading">
        <Reveal><p className="statement-line">{content.eyebrow}</p><h2>{content.title}</h2></Reveal>
        <Reveal><p>{content.copy}</p></Reveal>
      </div>
      <div className="shell tech-stack">
        {content.layers.map((layer, index) => (
          <Reveal className="tech-layer" key={layer.title}>
            <span>{String(index + 1).padStart(2, "0")}</span><div><h3>{layer.title}</h3><p>{layer.copy}</p></div><i aria-hidden="true" />
          </Reveal>
        ))}
      </div>
      <p className="shell v2-disclosure">{content.notice}</p>
    </section>
  );
}

export function RoadmapSection() {
  const { locale } = useLocale();
  const content = homeV2[locale].roadmap;
  return (
    <section className="v2-roadmap" id="roadmap">
      <div className="shell">
        <Reveal className="v2-heading"><p className="statement-line">{content.eyebrow}</p><h2>{content.title}</h2><p>{content.copy}</p></Reveal>
        <div className="condition-track">
          {content.stages.map((stage) => <Reveal className="condition-stage" key={stage.code}><span>{stage.code}</span><h3>{stage.title}</h3><p>{stage.copy}</p></Reveal>)}
        </div>
        <p className="v2-disclosure">{content.notice}</p>
      </div>
    </section>
  );
}

export function ComplianceSection() {
  const { locale } = useLocale();
  const content = homeV2[locale].compliance;
  return (
    <section className="v2-compliance" id="compliance">
      <div className="shell compliance-grid">
        <Reveal className="v2-heading"><p className="statement-line">{content.eyebrow}</p><h2>{content.title}</h2><p>{content.copy}</p></Reveal>
        <Reveal className="legal-flow" aria-label="BVI, Pakistan, Hong Kong">
          <div><strong>BVI</strong><span>ISSUANCE</span></div><i aria-hidden="true">→</i><div><strong>PK</strong><span>MANUFACTURING</span></div><i aria-hidden="true">→</i><div><strong>HK</strong><span>OPERATIONS</span></div>
        </Reveal>
      </div>
      <div className="shell compliance-cards">
        {content.cards.map((card) => <Reveal key={card.title}><h3>{card.title}</h3><p>{card.copy}</p></Reveal>)}
      </div>
      <div className="shell risk-panel">
        <strong>{content.riskTitle}</strong>
        <ul>{content.risks.map((risk) => <li key={risk}>{risk}</li>)}</ul>
        <p>{content.notice}</p>
      </div>
    </section>
  );
}
