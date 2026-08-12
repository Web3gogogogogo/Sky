"use client";

import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "motion/react";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { localeOptions, useLocale, type Locale } from "./LocaleProvider";
import { homeV2 } from "../content/v2";

const aircraftVariants: Variants = {
  hidden: {
    opacity: 0,
    x: "48vw",
    y: "18vh",
    scale: 0.28,
    rotate: -4,
  },
  visible: {
    opacity: [0, 1, 1],
    x: ["48vw", "-10vw", "0vw"],
    y: ["18vh", "-5vh", "0vh"],
    scale: [0.28, 1.34, 1],
    rotate: [-4, 2.5, 0],
    transition: {
      duration: 3.05,
      times: [0, 0.68, 1],
      ease: [0.18, 0.78, 0.18, 1],
    },
  },
};

function ArrowGlyph() {
  return <span aria-hidden="true">↗</span>;
}

export default function HeroMotion() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openPanel, setOpenPanel] = useState<string | null>(null);
  const { locale, setLocale, t } = useLocale();
  const content = homeV2[locale];
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);
  const backgroundScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.12]);
  const aircraftScrollX = useTransform(scrollYProgress, [0, 0.55, 1], ["0vw", "3vw", "24vw"]);
  const aircraftScrollY = useTransform(scrollYProgress, [0, 0.55, 1], ["0vh", "-2vh", "-14vh"]);
  const aircraftScrollScale = useTransform(scrollYProgress, [0, 0.55, 1], [1, 0.98, 0.58]);
  const aircraftScrollOpacity = useTransform(scrollYProgress, [0, 0.62, 0.96], [1, 1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.72], ["0vh", "-12vh"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.48, 0.78], [1, 1, 0]);
  const transitionY = useTransform(scrollYProgress, [0.56, 0.92], ["8vh", "0vh"]);
  const transitionOpacity = useTransform(scrollYProgress, [0.54, 0.76, 0.96], [0, 1, 1]);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const parallaxX = useSpring(pointerX, { stiffness: 70, damping: 20, mass: 0.7 });
  const parallaxY = useSpring(pointerY, { stiffness: 70, damping: 20, mass: 0.7 });

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    if (reducedMotion || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 18);
    pointerY.set(((event.clientY - bounds.top) / bounds.height - 0.5) * 12);
  }

  function handlePointerLeave() {
    pointerX.set(0);
    pointerY.set(0);
  }

  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setIsMenuOpen(false);
    }

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <section
      className="hero-sequence"
      data-reduced-motion={reducedMotion ? "true" : "false"}
      id="top"
      onPointerLeave={handlePointerLeave}
      onPointerMove={handlePointerMove}
      ref={sectionRef}
    >
      <div className="hero-sticky">
        <motion.div
          aria-hidden="true"
          className="hero-background"
          style={reducedMotion ? undefined : { scale: backgroundScale, y: backgroundY }}
        >
          <Image
            alt=""
            fill
            priority
            sizes="100vw"
            src="/skyhorizon-cloud-flight.webp"
            unoptimized
          />
        </motion.div>
        <div aria-hidden="true" className="hero-atmosphere" />
        <div aria-hidden="true" className="site-grain" />

        <header className="site-header">
        <nav aria-label="Primary navigation" className="nav shell">
          <a className="brand" href="#top" aria-label="SkyHorizon Initiative home">
            <Image
              alt=""
              className="brand-logo"
              height={40}
              priority
              src="/skyhorizon-logo.png"
              unoptimized
              width={69}
            />
            <span className="brand-name">SkyHorizon Initiative</span>
          </a>
          <div className="nav-groups" onMouseLeave={() => setOpenPanel(null)}>
            {[
              ["product", t("nav.product"), t("nav.productDesc"), [["#product", t("nav.product")]]],
              ["assets", t("nav.assets"), t("nav.assetDesc"), [["#model", t("nav.model")], ["#subscribe", t("nav.subscribe")]]],
              ["platform", t("nav.platform"), t("nav.platformDesc"), [["#technology", t("nav.technology")], ["/whitepaper", content.hero.secondary]]],
            ].map(([id, label, description, links]) => (
              <div className="nav-group" key={id as string}>
                <button aria-expanded={openPanel === id} className="nav-group-trigger" onClick={() => setOpenPanel(openPanel === id ? null : id as string)} onFocus={() => setOpenPanel(id as string)} onMouseEnter={() => setOpenPanel(id as string)} type="button">
                  {label as string}<span aria-hidden="true">⌄</span>
                </button>
                <div className={`nav-panel ${openPanel === id ? "is-open" : ""}`}>
                  <p>{description as string}</p>
                  <div>{(links as string[][]).map(([href, text]) => <a href={href} key={href} onClick={() => setOpenPanel(null)}>{text}<ArrowGlyph /></a>)}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="nav-actions">
            <div className="language-menu">
              <button aria-expanded={openPanel === "language"} aria-label={t("nav.language")} className="language-trigger" onClick={() => setOpenPanel(openPanel === "language" ? null : "language")} type="button">
                <span aria-hidden="true">◎</span>{localeOptions.find((item) => item.code === locale)?.short}<span aria-hidden="true">⌄</span>
              </button>
              <div className={`language-panel ${openPanel === "language" ? "is-open" : ""}`} role="menu">
                {localeOptions.map((item) => <button aria-current={locale === item.code ? "true" : undefined} key={item.code} onClick={() => { setLocale(item.code); setOpenPanel(null); }} role="menuitem" type="button"><span>{item.short}</span>{item.label}<i aria-hidden="true">{locale === item.code ? "●" : ""}</i></button>)}
              </div>
            </div>
            <a className="nav-cta" href="#subscribe">{t("nav.cta")} <ArrowGlyph /></a>
          </div>
          <button
            aria-controls="mobile-navigation"
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? "關閉導航選單" : "開啟導航選單"}
            className="nav-toggle"
            onClick={() => setIsMenuOpen((open) => !open)}
            type="button"
          >
            <span />
            <span />
          </button>
          <div
            className={`mobile-navigation ${isMenuOpen ? "is-open" : ""}`}
            id="mobile-navigation"
          >
            <a href="#product" onClick={closeMenu}>{t("nav.product")}</a>
            <a href="#model" onClick={closeMenu}>{t("nav.model")}</a>
            <a href="#subscribe" onClick={closeMenu}>{t("nav.subscribe")}</a>
            <a href="#technology" onClick={closeMenu}>{t("nav.technology")}</a>
            <a href="#roadmap" onClick={closeMenu}>{t("nav.roadmap")}</a>
            <a href="/whitepaper" onClick={closeMenu}>{content.hero.secondary}</a>
            <div className="mobile-language" aria-label={t("nav.language")}>{localeOptions.map((item) => <button aria-current={locale === item.code ? "true" : undefined} key={item.code} onClick={() => setLocale(item.code as Locale)} type="button">{item.short}</button>)}</div>
            <button disabled type="button">{t("nav.mine")} <span>{t("nav.soon")}</span></button>
            <button disabled type="button">{t("nav.invite")} <span>{t("nav.soon")}</span></button>
          </div>
        </nav>
        </header>

        <motion.div
          aria-hidden="true"
          className="aircraft-scroll-layer"
          style={
            reducedMotion
              ? undefined
              : {
                  opacity: aircraftScrollOpacity,
                  scale: aircraftScrollScale,
                  x: aircraftScrollX,
                  y: aircraftScrollY,
                }
          }
        >
          <motion.div className="aircraft-parallax-layer" style={reducedMotion ? undefined : { x: parallaxX, y: parallaxY }}>
            <motion.div
              animate={reducedMotion ? undefined : "visible"}
              className="aircraft-intro-layer"
              initial={reducedMotion ? false : "hidden"}
              variants={aircraftVariants}
            >
              <Image
                alt=""
                className="aircraft-image"
                height={407}
                priority
                sizes="(max-width: 700px) 94vw, 66vw"
                src="/skyhorizon-aircraft-cutout.webp"
                unoptimized
                width={1500}
              />
              <motion.span
                className="flight-trail flight-trail-main"
                initial={reducedMotion ? false : { opacity: 0, scaleX: 0 }}
                animate={reducedMotion ? undefined : { opacity: [0, 0.8, 0], scaleX: [0, 1, 0.72] }}
                transition={{ duration: 2.35, delay: 0.42, times: [0, 0.6, 1] }}
              />
              <motion.span
                className="flight-trail flight-trail-secondary"
                initial={reducedMotion ? false : { opacity: 0, scaleX: 0 }}
                animate={reducedMotion ? undefined : { opacity: [0, 0.36, 0], scaleX: [0, 1, 0.7] }}
                transition={{ duration: 2.25, delay: 0.62, times: [0, 0.58, 1] }}
              />
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-content shell"
          style={reducedMotion ? undefined : { opacity: contentOpacity, y: contentY }}
        >
          <p className="hero-label">{content.hero.label}</p>
          <h1>
            {content.hero.title1}
            <br />
            <span>{content.hero.title2}</span>
          </h1>
          <p className="hero-copy">
            {content.hero.copy}
          </p>
          <motion.div
            animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            className="hero-actions"
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            transition={{ duration: 0.65, delay: 2.1, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <a className="button button-primary" href="#naec">
              {content.hero.primary} <ArrowGlyph />
            </a>
            <a className="button button-secondary" href="/whitepaper">
              {content.hero.secondary}
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-transition shell"
          style={reducedMotion ? undefined : { opacity: transitionOpacity, y: transitionY }}
        >
          <p>{content.hero.transition}</p>
        </motion.div>
      </div>
    </section>
  );
}
