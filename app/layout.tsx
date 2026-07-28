import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const origin = `${protocol}://${host}`;

  return {
    title: "NEAM — 新能源飞机 RWA 基础设施",
    description:
      "以新能源飞机制造为真实价值锚，将绿色电力、算力、碳资产与订单收益权带入链上。",
    openGraph: {
      title: "NEAM — 让未来航空成为可验证资产",
      description: "新能源飞机制造 × Web3 RWA 基础设施",
      type: "website",
      url: origin,
      images: [{ url: `${origin}/og.png`, width: 1200, height: 630, alt: "NEAM 新能源飞机 RWA" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "NEAM — 让未来航空成为可验证资产",
      description: "新能源飞机制造 × Web3 RWA 基础设施",
      images: [`${origin}/og.png`],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}
      </body>
    </html>
  );
}
