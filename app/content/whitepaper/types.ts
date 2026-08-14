import type { Locale } from "../../components/LocaleProvider";

export type WhitepaperHeadingBlock = {
  type: "heading";
  level: 2 | 3;
  id: string;
  text: string;
};

export type WhitepaperTextBlock = {
  type: "paragraph" | "step" | "listItem";
  text: string;
};

export type WhitepaperFigureBlock = {
  type: "figure";
  src: string;
  title: string;
  caption: string;
  alt: string;
};

export type WhitepaperTableBlock = {
  type: "table";
  caption: string;
  headers: string[];
  rows: string[][];
};

export type WhitepaperBlock =
  | WhitepaperHeadingBlock
  | WhitepaperTextBlock
  | WhitepaperFigureBlock
  | WhitepaperTableBlock;

export type WhitepaperSection = {
  id: string;
  title: string;
  blocks: WhitepaperBlock[];
};

export type WhitepaperDocument = {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  intro: string;
  coverFacts: string[];
  notice: string;
  labels: {
    contents: string;
    progress: string;
    openFigure: string;
    closeFigure: string;
    tableScroll: string;
    back: string;
    top: string;
    important: string;
  };
  sections: WhitepaperSection[];
};

export type WhitepaperLocale = Locale;
