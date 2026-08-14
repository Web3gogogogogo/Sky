import type { WhitepaperDocument, WhitepaperLocale } from "./types";
import zhHant from "./locales/zh-Hant.json";

export const defaultWhitepaper = zhHant as WhitepaperDocument;

const localeLoaders: Record<WhitepaperLocale, () => Promise<WhitepaperDocument>> = {
  "zh-Hant": async () => defaultWhitepaper,
  "zh-CN": async () => (await import("./locales/zh-CN.json")).default as WhitepaperDocument,
  en: async () => (await import("./locales/en.json")).default as WhitepaperDocument,
  ko: async () => (await import("./locales/ko.json")).default as WhitepaperDocument,
  ja: async () => (await import("./locales/ja.json")).default as WhitepaperDocument,
  vi: async () => (await import("./locales/vi.json")).default as WhitepaperDocument,
  ur: async () => (await import("./locales/ur.json")).default as WhitepaperDocument,
};

export async function loadWhitepaper(locale: WhitepaperLocale) {
  return localeLoaders[locale]();
}

export type {
  WhitepaperBlock,
  WhitepaperDocument,
  WhitepaperFigureBlock,
  WhitepaperHeadingBlock,
  WhitepaperSection,
  WhitepaperTableBlock,
  WhitepaperTextBlock,
} from "./types";
