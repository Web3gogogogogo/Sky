"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { homeV2 } from "../content/v2";
import { localeOptions, useLocale } from "./LocaleProvider";

const sections = [
  { id: "product", labelKey: "nav.product" },
  { id: "naec", labelKey: "nav.naec" },
  { id: "model", labelKey: "nav.model" },
  { id: "technology", labelKey: "nav.technology" },
] as const;

function getFocusable(container: HTMLElement | null) {
  if (!container) return [];
  return Array.from(container.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'));
}

export default function SiteHeader() {
  const pathname = usePathname();
  const { locale, setLocale, t } = useLocale();
  const content = homeV2[locale];
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(pathname === "/whitepaper" ? "whitepaper" : "top");
  const currentSection = pathname === "/whitepaper" ? "whitepaper" : activeSection;
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const languageRef = useRef<HTMLDivElement>(null);

  const homeHref = useCallback((id: string) => pathname === "/" ? `#${id}` : `/#${id}`, [pathname]);

  const closeMenu = useCallback((restoreFocus = false) => {
    setIsMenuOpen(false);
    if (restoreFocus) window.requestAnimationFrame(() => menuButtonRef.current?.focus());
  }, []);

  useEffect(() => {
    const updateScrolled = () => setIsScrolled(window.scrollY > 48);
    updateScrolled();
    window.addEventListener("scroll", updateScrolled, { passive: true });
    return () => window.removeEventListener("scroll", updateScrolled);
  }, []);

  useEffect(() => {
    if (pathname === "/whitepaper") return;

    const ids = ["product", "naec", "model", "technology", "subscribe"];
    const elements = ids.map((id) => document.getElementById(id)).filter((item): item is HTMLElement => Boolean(item));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActiveSection(visible[0].target.id);
      },
      { rootMargin: "-72px 0px -58% 0px", threshold: [0.05, 0.2, 0.5] },
    );
    elements.forEach((element) => observer.observe(element));

    const syncHash = () => {
      const hash = window.location.hash.slice(1);
      if (ids.includes(hash)) setActiveSection(hash);
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);
    window.addEventListener("popstate", syncHash);
    return () => {
      observer.disconnect();
      window.removeEventListener("hashchange", syncHash);
      window.removeEventListener("popstate", syncHash);
    };
  }, [pathname]);

  useEffect(() => {
    if (!isMenuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusables = getFocusable(drawerRef.current);
    focusables[0]?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu(true);
        return;
      }
      if (event.key !== "Tab" || focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [closeMenu, isMenuOpen]);

  useEffect(() => {
    const closeLanguage = (event: MouseEvent) => {
      if (!languageRef.current?.contains(event.target as Node)) setIsLanguageOpen(false);
    };
    document.addEventListener("mousedown", closeLanguage);
    return () => document.removeEventListener("mousedown", closeLanguage);
  }, []);

  const activate = (id: string) => {
    setActiveSection(id);
    setIsLanguageOpen(false);
    closeMenu();
  };

  return (
    <header className={`global-header ${isScrolled ? "is-compact" : ""}`}>
      <nav aria-label={t("nav.primaryLabel")} className="global-nav shell">
        <a className="brand" href={homeHref("top")} aria-label="SkyHorizon Initiative home" onClick={() => activate("top")}>
          <Image alt="" className="brand-logo" height={40} priority src="/skyhorizon-logo.png" unoptimized width={69} />
          <span className="brand-name">SkyHorizon Initiative</span>
        </a>

        <div className="global-nav-links">
          {sections.map((item) => (
            <a aria-current={currentSection === item.id ? "location" : undefined} href={homeHref(item.id)} key={item.id} onClick={() => activate(item.id)}>
              {t(item.labelKey)}
            </a>
          ))}
          <a aria-current={currentSection === "whitepaper" ? "page" : undefined} href="/whitepaper" onClick={() => activate("whitepaper")}>{content.hero.secondary}</a>
        </div>

        <div className="global-nav-actions">
          <div className="global-language" ref={languageRef}>
            <button aria-expanded={isLanguageOpen} aria-label={t("nav.language")} className="global-language-trigger" onClick={() => setIsLanguageOpen((open) => !open)} type="button">
              <span aria-hidden="true">◎</span>{localeOptions.find((item) => item.code === locale)?.short}<i aria-hidden="true">⌄</i>
            </button>
            <div className={`global-language-panel ${isLanguageOpen ? "is-open" : ""}`} role="menu">
              {localeOptions.map((item) => <button aria-current={locale === item.code ? "true" : undefined} key={item.code} onClick={() => { setLocale(item.code); setIsLanguageOpen(false); }} role="menuitem" type="button"><span>{item.short}</span>{item.label}<i aria-hidden="true">{locale === item.code ? "●" : ""}</i></button>)}
            </div>
          </div>
          <a className="global-nav-cta" href={homeHref("subscribe")} onClick={() => activate("subscribe")}>{t("nav.cta")} <span aria-hidden="true">↗</span></a>
          <button aria-controls="global-mobile-navigation" aria-expanded={isMenuOpen} aria-label={isMenuOpen ? t("nav.closeMenu") : t("nav.openMenu")} className="global-menu-toggle" onClick={() => setIsMenuOpen((open) => !open)} ref={menuButtonRef} type="button"><span /><span /></button>
        </div>
      </nav>

      <button aria-hidden={!isMenuOpen} aria-label={t("nav.closeMenu")} className={`global-menu-backdrop ${isMenuOpen ? "is-open" : ""}`} onClick={() => closeMenu(true)} tabIndex={isMenuOpen ? 0 : -1} type="button" />
      <div aria-hidden={!isMenuOpen} aria-label={t("nav.primaryLabel")} className={`global-mobile-drawer ${isMenuOpen ? "is-open" : ""}`} id="global-mobile-navigation" ref={drawerRef} role="navigation">
        <div className="global-mobile-links">
          {sections.map((item) => <a aria-current={currentSection === item.id ? "location" : undefined} href={homeHref(item.id)} key={item.id} onClick={() => activate(item.id)}>{t(item.labelKey)}<span aria-hidden="true">↘</span></a>)}
          <a aria-current={currentSection === "whitepaper" ? "page" : undefined} href="/whitepaper" onClick={() => activate("whitepaper")}>{content.hero.secondary}<span aria-hidden="true">↗</span></a>
        </div>
        <div className="global-mobile-languages" aria-label={t("nav.language")}>
          <strong>{t("nav.language")}</strong>
          <div>{localeOptions.map((item) => <button aria-current={locale === item.code ? "true" : undefined} key={item.code} onClick={() => setLocale(item.code)} type="button">{item.short}</button>)}</div>
        </div>
      </div>
    </header>
  );
}
