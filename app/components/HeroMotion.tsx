"use client";

import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useEffect, useRef, useState, type PointerEvent } from "react";

const aircraftVariants = {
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
            src="/neam-cloud-flight.webp"
            unoptimized
          />
        </motion.div>
        <div aria-hidden="true" className="hero-atmosphere" />
        <div aria-hidden="true" className="site-grain" />

        <nav aria-label="主导航" className="nav shell">
          <a className="brand" href="#top">
            <span className="brand-mark">N</span>
            <span>NEAM</span>
          </a>
          <div className="nav-links">
            <a href="#model">资产模型</a>
            <a href="#subscribe">RWA认购</a>
            <a href="#technology">技术底座</a>
            <a href="#roadmap">项目披露</a>
            <button className="nav-disabled" disabled type="button">
              我的资产 <span>暂未开放</span>
            </button>
            <button className="nav-disabled" disabled type="button">
              邀请中心 <span>暂未开放</span>
            </button>
          </div>
          <a className="nav-cta" href="#subscribe">
            立即认购 <ArrowGlyph />
          </a>
          <button
            aria-controls="mobile-navigation"
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? "关闭导航菜单" : "打开导航菜单"}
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
            <a href="#model" onClick={closeMenu}>资产模型</a>
            <a href="#subscribe" onClick={closeMenu}>RWA认购</a>
            <a href="#technology" onClick={closeMenu}>技术底座</a>
            <a href="#roadmap" onClick={closeMenu}>项目披露</a>
            <button disabled type="button">
              我的资产 <span>暂未开放</span>
            </button>
            <button disabled type="button">
              邀请中心 <span>暂未开放</span>
            </button>
          </div>
        </nav>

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
                src="/neam-aircraft-cutout.webp"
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
          <p className="hero-label">NEW ENERGY AIRCRAFT / REAL WORLD ASSETS</p>
          <h1>
            让未来航空
            <br />
            成为<span>可验证资产</span>
          </h1>
          <p className="hero-copy">
            以新能源飞机制造为真实价值锚，将绿色电力、分布式算力、碳减排量与订单收益权带入链上。
          </p>
          <motion.div
            animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            className="hero-actions"
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            transition={{ duration: 0.65, delay: 2.1, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <a className="button button-primary" href="#model">
              探索资产模型 <ArrowGlyph />
            </a>
            <a className="button button-secondary" href="#roadmap">
              查看项目披露
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-transition shell"
          style={reducedMotion ? undefined : { opacity: transitionOpacity, y: transitionY }}
        >
          <p>制造业的每一份真实价值，都应拥有可验证、可审计、可连接的数字坐标。</p>
        </motion.div>
      </div>
    </section>
  );
}
