"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { useLocale } from "./LocaleProvider";

export default function AmphibiousShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { t } = useLocale();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const primaryScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.06, 1, 1.035]);
  const primaryY = useTransform(scrollYProgress, [0, 1], ["-3%", "3%"]);
  const primaryFilter = useTransform(
    scrollYProgress,
    [0.08, 0.48, 0.82],
    ["saturate(0.5) brightness(0.68)", "saturate(1) brightness(0.92)", "saturate(1.06) brightness(0.84)"],
  );
  const shadeOpacity = useTransform(scrollYProgress, [0.1, 0.5, 0.9], [0.78, 0.28, 0.52]);
  const contentY = useTransform(scrollYProgress, [0.12, 0.62], [54, -24]);
  const contentOpacity = useTransform(scrollYProgress, [0.08, 0.3, 0.84], [0, 1, 1]);
  const detailY = useTransform(scrollYProgress, [0.18, 0.82], [90, -58]);
  const detailOpacity = useTransform(scrollYProgress, [0.2, 0.48, 0.92], [0, 1, 1]);

  return (
    <section aria-labelledby="amphibious-title" className="amphibious-showcase" id="flight" ref={sectionRef}>
      <div className="amphibious-sticky">
        <motion.figure
          className="amphibious-primary"
          style={reducedMotion ? undefined : { filter: primaryFilter, scale: primaryScale, y: primaryY }}
        >
          <Image
            alt={t("flight.primaryAlt")}
            fill
            sizes="100vw"
            src="/skyhorizon-amphibious-flight.webp"
            unoptimized
          />
        </motion.figure>

        <motion.div
          aria-hidden="true"
          className="amphibious-shade"
          style={reducedMotion ? undefined : { opacity: shadeOpacity }}
        />
        <div aria-hidden="true" className="amphibious-grain" />

        <motion.div
          className="shell amphibious-copy"
          style={reducedMotion ? undefined : { opacity: contentOpacity, y: contentY }}
        >
          <p className="statement-line">{t("flight.eyebrow")}</p>
          <h2 id="amphibious-title">{t("flight.title")}</h2>
          <p>{t("flight.copy")}</p>
          <div className="amphibious-proof">
            <span aria-hidden="true" />
            <strong>{t("flight.primaryLabel")}</strong>
          </div>
        </motion.div>

        <motion.figure
          className="amphibious-detail"
          style={reducedMotion ? undefined : { opacity: detailOpacity, y: detailY }}
        >
          <Image
            alt={t("flight.detailAlt")}
            fill
            sizes="(max-width: 700px) calc(100vw - 36px), 42vw"
            src="/skyhorizon-amphibious-detail.webp"
            unoptimized
          />
          <figcaption>
            <span>02 / DETAIL</span>
            <strong>{t("flight.detailLabel")}</strong>
          </figcaption>
        </motion.figure>

        <div aria-hidden="true" className="amphibious-rail">
          <span>01</span>
          <i />
          <span>02</span>
        </div>
      </div>
    </section>
  );
}
