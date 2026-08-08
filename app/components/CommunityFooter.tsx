"use client";

import { useState } from "react";
import { useLocale, type Locale } from "./LocaleProvider";

const copy: Record<Locale, { eyebrow: string; title: string; text: string; email: string; soon: string; notice: string }> = {
  "zh-CN": { eyebrow: "官方社区", title: "关注 SkyHorizon Initiative 的下一段航程。", text: "官方频道正在筹备中。先加入入口，开放后即可直达。", email: "官方邮箱", soon: "即将开放", notice: "官方频道即将开放，敬请关注。" },
  "zh-Hant": { eyebrow: "官方社群", title: "關注 SkyHorizon Initiative 的下一段航程。", text: "官方頻道正在籌備中。先加入入口，開放後即可直達。", email: "官方信箱", soon: "即將開放", notice: "官方頻道即將開放，敬請關注。" },
  en: { eyebrow: "OFFICIAL COMMUNITY", title: "Follow the next leg of SkyHorizon Initiative’s journey.", text: "Official channels are being prepared. These links will activate when they launch.", email: "Official email", soon: "Coming soon", notice: "This official channel is coming soon." },
  ko: { eyebrow: "공식 커뮤니티", title: "SkyHorizon Initiative의 다음 여정을 함께하세요.", text: "공식 채널을 준비 중입니다. 공개 후 바로 연결됩니다.", email: "공식 이메일", soon: "준비 중", notice: "공식 채널이 곧 공개됩니다." },
  ja: { eyebrow: "公式コミュニティ", title: "SkyHorizon Initiativeの次の航路をフォロー。", text: "公式チャンネルを準備中です。公開後、この入口からアクセスできます。", email: "公式メール", soon: "近日公開", notice: "公式チャンネルは近日公開予定です。" },
  vi: { eyebrow: "CỘNG ĐỒNG CHÍNH THỨC", title: "Theo dõi chặng bay tiếp theo của SkyHorizon Initiative.", text: "Các kênh chính thức đang được chuẩn bị và sẽ kích hoạt khi ra mắt.", email: "Email chính thức", soon: "Sắp ra mắt", notice: "Kênh chính thức sẽ sớm ra mắt." },
  ur: { eyebrow: "آفیشل کمیونٹی", title: "SkyHorizon Initiative کے اگلے سفر سے جڑے رہیں۔", text: "آفیشل چینلز تیار کیے جا رہے ہیں اور لانچ کے بعد یہیں دستیاب ہوں گے۔", email: "آفیشل ای میل", soon: "جلد آرہا ہے", notice: "آفیشل چینل جلد دستیاب ہوگا۔" },
};

const channels = [
  { name: "Telegram", mark: "➤" },
  { name: "X", mark: "X" },
  { name: "Discord", mark: "D" },
] as const;

export default function CommunityFooter() {
  const { locale } = useLocale();
  const labels = copy[locale] ?? copy["zh-Hant"];
  const [notice, setNotice] = useState("");

  function showNotice(channel: string) {
    setNotice(`${channel} · ${labels.notice}`);
  }

  return (
    <footer className="community-footer">
      <div className="shell community-heading">
        <div><p className="statement-line">{labels.eyebrow}</p><h2>{labels.title}</h2></div>
        <p>{labels.text}</p>
      </div>
      <div className="shell community-links">
        {channels.map((channel) => (
          <button key={channel.name} onClick={() => showNotice(channel.name)} type="button">
            <span className="community-mark" aria-hidden="true">{channel.mark}</span>
            <strong>{channel.name}</strong>
            <small>{labels.soon}</small>
            <span className="community-arrow" aria-hidden="true">↗</span>
          </button>
        ))}
        <button onClick={() => showNotice(labels.email)} type="button">
          <span className="community-mark" aria-hidden="true">@</span>
          <strong>{labels.email}</strong>
          <small>{labels.soon}</small>
          <span className="community-arrow" aria-hidden="true">↗</span>
        </button>
      </div>
      <div aria-live="polite" className={`community-notice ${notice ? "is-visible" : ""}`}>
        <span aria-hidden="true">●</span>{notice}
      </div>
      <div className="shell footer-signature"><span>SkyHorizon Initiative</span><span>NEAM / NEW ENERGY AIRCRAFT / REAL WORLD ASSETS</span><span>© 2026</span></div>
    </footer>
  );
}
