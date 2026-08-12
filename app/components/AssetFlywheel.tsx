"use client";

import {
  motion,
  type MotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useRef } from "react";
import { useLocale } from "./LocaleProvider";
import { homeV2, type V2Module } from "../content/v2";

function FlywheelNode({
  asset,
  index,
  progress,
  reducedMotion,
}: {
  asset: V2Module;
  index: number;
  progress: MotionValue<number>;
  reducedMotion: boolean | null;
}) {
  const { t } = useLocale();
  const start = index * 0.235;
  const fadeIn = index === 0 ? 0 : start - 0.07;
  const activeStart = index === 0 ? 0.001 : start;
  const activeEnd = start + 0.16;
  const fadeOut = Math.min(1, start + 0.25);
  const nodeOpacity = useTransform(progress, [fadeIn, activeStart, activeEnd, fadeOut], [index === 0 ? 1 : 0.24, 1, 1, 0.24]);
  const detailOpacity = useTransform(progress, [fadeIn, activeStart, activeEnd, fadeOut], [index === 0 ? 1 : 0, 1, 1, 0]);
  const scale = useTransform(progress, [fadeIn, activeStart, activeEnd, fadeOut], [index === 0 ? 1 : 0.92, 1, 1, 0.92]);
  const detailY = useTransform(progress, [fadeIn, activeStart], [index === 0 ? 0 : 26, 0]);

  return (
    <>
      <motion.div
        className={`flywheel-node flywheel-node-${index + 1}`}
        style={reducedMotion ? { opacity: 1, scale: 1 } : { opacity: nodeOpacity, scale }}
      >
        <strong>{asset.symbol}</strong>
        <span>{asset.name}</span>
      </motion.div>
      <motion.article
        className="flywheel-detail"
        style={reducedMotion ? { opacity: 1, y: 0 } : { opacity: detailOpacity, y: detailY }}
      >
        <div className="asset-code">{asset.symbol}</div>
        <span className="research-status">{asset.status}</span>
        <h3>{asset.name}</h3>
        <dl>
          <div>
            <dt>{t("model.unit")}</dt>
            <dd>{asset.unit}</dd>
          </div>
          <div>
            <dt>{t("model.use")}</dt>
            <dd>{asset.detail}</dd>
          </div>
        </dl>
      </motion.article>
    </>
  );
}

export default function AssetFlywheel() {
  const { locale, t } = useLocale();
  const content = homeV2[locale].modules;
  const assets = content.items;
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const orbitRotate = useTransform(scrollYProgress, [0, 1], [0, 38]);
  const centerScale = useTransform(scrollYProgress, [0, 0.18, 0.82, 1], [0.88, 1, 1, 0.92]);

  return (
    <section className="asset-model" id="model" ref={sectionRef}>
      <div className="flywheel-desktop">
        <div className="flywheel-sticky shell">
          <div className="section-heading flywheel-heading">
            <p className="section-label">{content.eyebrow}</p>
            <h2>
              {content.title}
            </h2>
            <p>
              {content.copy}
            </p>
          </div>

          <div className="flywheel-stage">
            <motion.div
              aria-hidden="true"
              className="flywheel-orbit"
              style={reducedMotion ? undefined : { rotate: orbitRotate }}
            />
            <motion.div
              className="flywheel-center"
              style={reducedMotion ? undefined : { scale: centerScale }}
            >
              <span>{content.center}</span>
              <strong>NAEC</strong>
              <small>{content.action}</small>
            </motion.div>
            {assets.map((asset, index) => (
              <FlywheelNode
                asset={asset}
                index={index}
                key={asset.symbol}
                progress={scrollYProgress}
                reducedMotion={reducedMotion}
              />
            ))}
          </div>
          <p className="model-notice">{content.notice}</p>
        </div>
      </div>

      <div className="flywheel-mobile shell">
        <div className="section-heading">
          <p className="section-label">{content.eyebrow}</p>
          <h2>
            {content.title}
          </h2>
          <p>{content.copy}</p>
        </div>
        <div className="mobile-naec">
          <span>{content.center}</span>
          <strong>NAEC</strong>
          <small>{content.action}</small>
        </div>
        <div className="mobile-assets">
          {assets.map((asset) => (
            <article key={asset.symbol}>
              <div>
                <strong>{asset.symbol}</strong>
                <span>{asset.name}</span>
              </div>
              <p className="research-status">{asset.status}</p>
              <dl>
                <div>
                  <dt>{t("model.unit")}</dt>
                  <dd>{asset.unit}</dd>
                </div>
                <div>
                  <dt>{t("model.use")}</dt>
                  <dd>{asset.detail}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
        <p className="model-notice">{content.notice}</p>
      </div>
    </section>
  );
}
