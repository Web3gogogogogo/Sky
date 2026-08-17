"use client";

import { useState } from "react";
import { useLocale, type Locale } from "./LocaleProvider";

type CommunityCopy = {
  eyebrow: string;
  title: string;
  text: string;
  email: string;
  open: string;
  emailAction: string;
  soon: string;
  notice: string;
};

const copy: Record<Locale, CommunityCopy> = {
  "zh-CN": {
    eyebrow: "官方社区",
    title: "关注 SkyHorizon Initiative 的下一段航程。",
    text: "通过官方社群获取最新进展；Telegram 频道仍在筹备中。",
    email: "官方邮箱",
    open: "访问官方频道",
    emailAction: "发送邮件",
    soon: "即将开放",
    notice: "官方频道即将开放，敬请关注。",
  },
  "zh-Hant": {
    eyebrow: "官方社群",
    title: "關注 SkyHorizon Initiative 的下一段航程。",
    text: "透過官方社群取得最新進展；Telegram 頻道仍在籌備中。",
    email: "官方信箱",
    open: "前往官方頻道",
    emailAction: "發送郵件",
    soon: "即將開放",
    notice: "官方頻道即將開放，敬請關注。",
  },
  en: {
    eyebrow: "OFFICIAL COMMUNITY",
    title: "Follow the next leg of SkyHorizon Initiative’s journey.",
    text: "Follow our official channels for updates. Telegram is still being prepared.",
    email: "Official email",
    open: "Open official channel",
    emailAction: "Send email",
    soon: "Coming soon",
    notice: "This official channel is coming soon.",
  },
  ko: {
    eyebrow: "공식 커뮤니티",
    title: "SkyHorizon Initiative의 다음 여정을 함께하세요.",
    text: "공식 채널에서 최신 소식을 확인하세요. Telegram 채널은 준비 중입니다.",
    email: "공식 이메일",
    open: "공식 채널 방문",
    emailAction: "이메일 보내기",
    soon: "준비 중",
    notice: "공식 채널이 곧 공개됩니다.",
  },
  ja: {
    eyebrow: "公式コミュニティ",
    title: "SkyHorizon Initiativeの次の航路をフォロー。",
    text: "公式チャンネルで最新情報をご確認ください。Telegramは準備中です。",
    email: "公式メール",
    open: "公式チャンネルへ",
    emailAction: "メールを送る",
    soon: "近日公開",
    notice: "公式チャンネルは近日公開予定です。",
  },
  vi: {
    eyebrow: "CỘNG ĐỒNG CHÍNH THỨC",
    title: "Theo dõi chặng bay tiếp theo của SkyHorizon Initiative.",
    text: "Theo dõi các kênh chính thức để nhận tin mới. Telegram vẫn đang được chuẩn bị.",
    email: "Email chính thức",
    open: "Mở kênh chính thức",
    emailAction: "Gửi email",
    soon: "Sắp ra mắt",
    notice: "Kênh chính thức sẽ sớm ra mắt.",
  },
  ur: {
    eyebrow: "آفیشل کمیونٹی",
    title: "SkyHorizon Initiative کے اگلے سفر سے جڑے رہیں۔",
    text: "تازہ معلومات کے لیے آفیشل چینلز کو فالو کریں۔ Telegram ابھی تیاری میں ہے۔",
    email: "آفیشل ای میل",
    open: "آفیشل چینل کھولیں",
    emailAction: "ای میل بھیجیں",
    soon: "جلد آرہا ہے",
    notice: "آفیشل چینل جلد دستیاب ہوگا۔",
  },
};

const officialChannels = [
  { name: "X", mark: "X", href: "https://x.com/SkyHorizon_web3" },
  { name: "Discord", mark: "D", href: "https://discord.gg/UAGmCbrEr" },
] as const;

const officialEmail = "SkyHorizon.web3@outlook.com";

export default function CommunityFooter() {
  const { locale } = useLocale();
  const labels = copy[locale] ?? copy["zh-Hant"];
  const [notice, setNotice] = useState("");

  function showTelegramNotice() {
    setNotice(`Telegram · ${labels.notice}`);
  }

  return (
    <footer className="community-footer">
      <div className="shell community-heading">
        <div><p className="statement-line">{labels.eyebrow}</p><h2>{labels.title}</h2></div>
        <p>{labels.text}</p>
      </div>
      <div className="shell community-links">
        <button className="community-card" onClick={showTelegramNotice} type="button">
          <span className="community-mark" aria-hidden="true">➤</span>
          <strong>Telegram</strong>
          <small>{labels.soon}</small>
          <span className="community-arrow" aria-hidden="true">↗</span>
        </button>
        {officialChannels.map((channel) => (
          <a
            aria-label={`${labels.open}: ${channel.name}`}
            className="community-card"
            href={channel.href}
            key={channel.name}
            rel="noopener noreferrer"
            target="_blank"
          >
            <span className="community-mark" aria-hidden="true">{channel.mark}</span>
            <strong>{channel.name}</strong>
            <small>{labels.open}</small>
            <span className="community-arrow" aria-hidden="true">↗</span>
          </a>
        ))}
        <a
          aria-label={`${labels.emailAction}: ${officialEmail}`}
          className="community-card"
          href={`mailto:${officialEmail}`}
        >
          <span className="community-mark" aria-hidden="true">@</span>
          <strong>{labels.email}</strong>
          <small className="community-address">{officialEmail}</small>
          <span className="community-arrow" aria-hidden="true">↗</span>
        </a>
      </div>
      <div aria-live="polite" className={`community-notice ${notice ? "is-visible" : ""}`}>
        <span aria-hidden="true">●</span>{notice}
      </div>
      <div className="shell footer-signature"><span>SkyHorizon Initiative</span><span>NAEC ECOSYSTEM GOVERNANCE</span><span>© 2026</span></div>
    </footer>
  );
}
