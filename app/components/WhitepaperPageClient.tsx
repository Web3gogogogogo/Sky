"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import { useLocale } from "./LocaleProvider";
import {
  defaultWhitepaper,
  loadWhitepaper,
  type WhitepaperBlock,
  type WhitepaperDocument,
  type WhitepaperFigureBlock,
  type WhitepaperHeadingBlock,
  type WhitepaperSection,
} from "../content/whitepaper";

const figureDimensions: Record<string, { width: number; height: number }> = {
  "/whitepaper/rwa-ecosystem.webp": { width: 941, height: 1672 },
  "/whitepaper/contract-security.webp": { width: 941, height: 1672 },
  "/whitepaper/iot-pipeline.webp": { width: 941, height: 1672 },
  "/whitepaper/naec-burn-path.webp": { width: 3840, height: 2160 },
  "/whitepaper/asset-loop.webp": { width: 1254, height: 1254 },
  "/whitepaper/legal-structure.webp": { width: 1313, height: 1198 },
};

type FaqItem = { heading: WhitepaperHeadingBlock; blocks: WhitepaperBlock[] };

function groupFaq(section: WhitepaperSection): FaqItem[] {
  const items: FaqItem[] = [];
  let current: FaqItem | null = null;
  section.blocks.forEach((block) => {
    if (block.type === "heading" && block.level === 2) {
      current = { heading: block, blocks: [] };
      items.push(current);
    } else if (current) {
      current.blocks.push(block);
    }
  });
  return items;
}

function FigureBlock({
  block,
  openLabel,
  onOpen,
}: {
  block: WhitepaperFigureBlock;
  openLabel: string;
  onOpen: (figure: WhitepaperFigureBlock) => void;
}) {
  const dimensions = figureDimensions[block.src] ?? { width: 1600, height: 1000 };
  return (
    <figure className="whitepaper-figure">
      <button aria-label={`${openLabel}：${block.title}`} onClick={() => onOpen(block)} type="button">
        <Image
          alt={block.alt}
          decoding="async"
          height={dimensions.height}
          loading="lazy"
          sizes="(max-width: 700px) calc(100vw - 40px), (max-width: 1100px) calc(100vw - 96px), 820px"
          src={block.src}
          unoptimized
          width={dimensions.width}
        />
        <span aria-hidden="true">↗</span>
      </button>
      <figcaption><strong>{block.title}</strong><span>{block.caption}</span></figcaption>
    </figure>
  );
}

function ContentBlocks({
  blocks,
  content,
  onOpenFigure,
}: {
  blocks: WhitepaperBlock[];
  content: WhitepaperDocument;
  onOpenFigure: (figure: WhitepaperFigureBlock) => void;
}) {
  const rendered = [];
  let index = 0;
  while (index < blocks.length) {
    const block = blocks[index];
    if (block.type === "step" || block.type === "listItem") {
      const type = block.type;
      const items: Array<{ text: string }> = [];
      while (index < blocks.length && blocks[index].type === type) {
        items.push(blocks[index] as Extract<WhitepaperBlock, { type: "step" | "listItem" }>);
        index += 1;
      }
      const List = type === "step" ? "ol" : "ul";
      rendered.push(<List className={`whitepaper-${type === "step" ? "steps" : "points"}`} key={`${type}-${index}`}>{items.map((item) => <li key={item.text}>{item.text}</li>)}</List>);
      continue;
    }

    if (block.type === "heading") {
      const Heading = block.level === 2 ? "h3" : "h4";
      rendered.push(<Heading id={block.id} key={block.id}>{block.text}</Heading>);
    } else if (block.type === "paragraph") {
      rendered.push(<p key={`${index}-${block.text.slice(0, 20)}`}>{block.text}</p>);
    } else if (block.type === "figure") {
      rendered.push(<FigureBlock block={block} key={block.src} onOpen={onOpenFigure} openLabel={content.labels.openFigure} />);
    } else if (block.type === "table") {
      rendered.push(
        <figure className="whitepaper-table-figure" key={block.caption}>
          <figcaption><strong>{block.caption}</strong><span>{content.labels.tableScroll}</span></figcaption>
          <div className="whitepaper-table-scroll" tabIndex={0}>
            <table>
              <thead><tr>{block.headers.map((header) => <th key={header} scope="col">{header}</th>)}</tr></thead>
              <tbody>{block.rows.map((row, rowIndex) => <tr key={`${block.caption}-${rowIndex}`}>{row.map((cell, cellIndex) => <td key={`${rowIndex}-${cellIndex}`}>{cell}</td>)}</tr>)}</tbody>
            </table>
          </div>
        </figure>,
      );
    }
    index += 1;
  }
  return <>{rendered}</>;
}

export default function WhitepaperPageClient() {
  const { locale } = useLocale();
  const [content, setContent] = useState<WhitepaperDocument>(defaultWhitepaper);
  const [activeSection, setActiveSection] = useState(defaultWhitepaper.sections[0].id);
  const [progress, setProgress] = useState(0);
  const [activeFigure, setActiveFigure] = useState<WhitepaperFigureBlock | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    let current = true;
    loadWhitepaper(locale).then((next) => {
      if (current) setContent(next);
    });
    return () => { current = false; };
  }, [locale]);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-whitepaper-section]"));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveSection((visible[0].target as HTMLElement).id);
      },
      { rootMargin: "-18% 0px -66% 0px", threshold: [0, 0.1] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [content]);

  useEffect(() => {
    const update = () => {
      const article = document.querySelector<HTMLElement>(".whitepaper-article");
      if (!article) return;
      const start = article.offsetTop;
      const total = Math.max(article.offsetHeight - window.innerHeight, 1);
      setProgress(Math.min(100, Math.max(0, ((window.scrollY - start) / total) * 100)));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [content]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (activeFigure && dialog && !dialog.open) dialog.showModal();
  }, [activeFigure]);

  const activeSubheadings = useMemo(() => {
    const section = content.sections.find((item) => item.id === activeSection);
    return section?.blocks.filter((block): block is WhitepaperHeadingBlock => block.type === "heading" && block.level === 2) ?? [];
  }, [activeSection, content]);

  const navigateTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", `#${id}`);
  };

  const closeFigure = () => {
    dialogRef.current?.close();
    setActiveFigure(null);
  };

  return (
    <main className="whitepaper-page" id="whitepaper-top">
      <div className="whitepaper-reading-progress" aria-hidden="true"><span style={{ transform: `scaleX(${progress / 100})` }} /></div>
      <section className="whitepaper-hero">
        <div className="whitepaper-hero-orbit" aria-hidden="true"><i /><i /><i /></div>
        <div className="whitepaper-hero-copy">
          <p className="statement-line">{content.eyebrow}</p>
          <h1>{content.title}</h1>
          <p className="whitepaper-intro">{content.intro}</p>
          <ul>{content.coverFacts.map((fact) => <li key={fact}>{fact}</li>)}</ul>
        </div>
      </section>

      <aside className="whitepaper-mobile-nav" aria-label={content.labels.contents}>
        <label htmlFor="whitepaper-section-select">{content.labels.contents}</label>
        <select id="whitepaper-section-select" onChange={(event) => navigateTo(event.target.value)} value={activeSection}>
          {content.sections.map((section, index) => <option key={section.id} value={section.id}>{String(index + 1).padStart(2, "0")} · {section.title}</option>)}
        </select>
      </aside>

      <div className="whitepaper-layout">
        <aside className="whitepaper-toc">
          <div className="whitepaper-toc-heading"><strong>{content.labels.contents}</strong><span>{Math.round(progress)}%</span></div>
          <nav aria-label={content.labels.contents}>
            {content.sections.map((section, index) => (
              <Fragment key={section.id}>
                <a aria-current={activeSection === section.id ? "location" : undefined} href={`#${section.id}`}>
                  <span>{String(index + 1).padStart(2, "0")}</span>{section.title}
                </a>
                {activeSection === section.id && activeSubheadings.length > 0 ? (
                  <div className="whitepaper-subnav">{activeSubheadings.map((heading) => <a href={`#${heading.id}`} key={heading.id}>{heading.text}</a>)}</div>
                ) : null}
              </Fragment>
            ))}
          </nav>
        </aside>

        <article className="whitepaper-article">
          <div className="whitepaper-notice"><strong>{content.labels.important}</strong><p>{content.notice}</p></div>
          {content.sections.map((section, index) => (
            <section data-whitepaper-section id={section.id} key={section.id}>
              <header><span>{String(index + 1).padStart(2, "0")}</span><h2>{section.title}</h2></header>
              {section.id === "faq" ? (
                <div className="whitepaper-faq-list">
                  {groupFaq(section).map((item, itemIndex) => (
                    <details key={item.heading.id} open={itemIndex === 0}>
                      <summary id={item.heading.id}>{item.heading.text}<span aria-hidden="true">＋</span></summary>
                      <div><ContentBlocks blocks={item.blocks} content={content} onOpenFigure={setActiveFigure} /></div>
                    </details>
                  ))}
                </div>
              ) : <ContentBlocks blocks={section.blocks} content={content} onOpenFigure={setActiveFigure} />}
            </section>
          ))}
          <footer className="whitepaper-footer-actions">
            <Link href="/">← {content.labels.back}</Link>
            <a href="#whitepaper-top">↑ {content.labels.top}</a>
          </footer>
        </article>
      </div>

      <dialog
        aria-label={activeFigure?.title}
        className="whitepaper-lightbox"
        onCancel={(event) => { event.preventDefault(); closeFigure(); }}
        onClick={(event) => { if (event.target === dialogRef.current) closeFigure(); }}
        ref={dialogRef}
      >
        <button aria-label={content.labels.closeFigure} onClick={closeFigure} type="button">×</button>
        {activeFigure ? (
          <div>
            <Image
              alt={activeFigure.alt}
              height={figureDimensions[activeFigure.src]?.height ?? 1000}
              sizes="92vw"
              src={activeFigure.src}
              unoptimized
              width={figureDimensions[activeFigure.src]?.width ?? 1600}
            />
            <p><strong>{activeFigure.title}</strong><span>{activeFigure.caption}</span></p>
          </div>
        ) : null}
      </dialog>
    </main>
  );
}
