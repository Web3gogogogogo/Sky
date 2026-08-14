import type { Metadata } from "next";
import { headers } from "next/headers";
import WhitepaperPageClient from "../components/WhitepaperPageClient";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const origin = `${protocol}://${host}`;
  const title = "SkyHorizon Initiative 白皮書 | 航空製造 RWA 生態";
  const description = "完整呈現 SkyHorizon Initiative 的航空製造、NAEC、實體資產研究模組、技術、治理、合規與風險。";
  return {
    title,
    description,
    openGraph: { title, description, type: "article", url: `${origin}/whitepaper`, images: [{ url: `${origin}/og.png`, width: 1200, height: 630, alt: "SkyHorizon Initiative · NAEC 首期治理入口" }] },
    twitter: { card: "summary_large_image", title, description, images: [`${origin}/og.png`] },
  };
}

export default function WhitepaperPage() {
  return <WhitepaperPageClient />;
}
