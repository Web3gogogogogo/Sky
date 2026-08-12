"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type Locale = "zh-CN" | "en" | "zh-Hant" | "ko" | "ja" | "vi" | "ur";

export const localeOptions: { code: Locale; label: string; short: string }[] = [
  { code: "en", label: "English", short: "EN" },
  { code: "zh-Hant", label: "繁體中文", short: "繁" },
  { code: "ko", label: "한국어", short: "KO" },
  { code: "ja", label: "日本語", short: "JA" },
  { code: "vi", label: "Tiếng Việt", short: "VI" },
  { code: "ur", label: "اردو", short: "UR" },
];

const messages: Record<Locale, Record<string, string>> = {
  "zh-CN": {
    "nav.product": "项目定位", "nav.assets": "NAEC 与研究模块", "nav.platform": "技术与披露",
    "nav.model": "研究模块", "nav.subscribe": "NAEC 演示", "nav.technology": "技术底座", "nav.roadmap": "项目披露",
    "nav.mine": "我的资产", "nav.invite": "邀请中心", "nav.soon": "暂未开放", "nav.cta": "购买 NAEC", "nav.language": "语言",
    "nav.productDesc": "了解 SkyHorizon Initiative 的真实航空制造定位", "nav.assetDesc": "查看 NAEC 首期入口与四个未发行研究模块", "nav.platformDesc": "查看技术架构、合规要求与条件路线图",
    "hero.title1": "让未来航空", "hero.title2": "成为可验证资产", "hero.copy": "以新能源飞机制造为真实价值锚，将绿色电力、分布式算力、碳减排量与订单收益权带入链上。",
    "hero.explore": "探索资产模型", "hero.disclosure": "查看项目披露", "hero.transition": "制造业的每一份真实价值，都应拥有可验证、可审计、可连接的数字坐标。",
    "product.eyebrow": "SKYHORIZON INITIATIVE / RWA INFRASTRUCTURE", "product.title": "把飞机制造的价值，拆解成可验证的资产网络。",
    "product.copy": "SkyHorizon Initiative 从真实制造出发，用可信数据证明资产，用协调层连接流动性，让绿色航空的长期价值获得透明、合规的数字表达。",
    "product.manufacturing": "真实制造", "product.manufacturingCopy": "新能源飞机订单、生产与交付构成资产价值锚。",
    "product.verification": "可信验证", "product.verificationCopy": "IoT、碳 DNA 与链上凭证记录完整生命周期。",
    "product.liquidity": "全球连接", "product.liquidityCopy": "以合规架构连接亚太、中东与全球资本市场。",
    "flight.eyebrow": "REAL-WORLD AIRCRAFT / AMPHIBIOUS PLATFORM", "flight.title": "从水面起航，让下一代航空进入真实世界。", "flight.copy": "SkyHorizon Initiative 以真实水上飞机平台连接工程验证与下一代航空愿景，让每一次起航都成为可观察、可记录的现实进展。", "flight.primaryLabel": "实机平台 / 湖面验证", "flight.detailLabel": "工程细节 / 水陆两栖结构", "flight.primaryAlt": "SkyHorizon Initiative 水上飞机在蓝调湖面停泊", "flight.detailAlt": "SkyHorizon Initiative 水上飞机机翼、座舱与浮筒细节",
    "manifesto.lead": "真实制造，真实资产，真实验证。", "manifesto.title": "这不是一枚关于飞机的代币。", "manifesto.titleAccent": "这是制造业价值的新坐标系。",
    "manifesto.copy": "传统数字化解决效率，Web3 解决信任与资本。SkyHorizon Initiative 让每一次发电、每一份减排与每一笔订单都成为可编程、可审计、可跨境连接的资产。",
    "model.title": "四种实体资产，汇入一个协调层。", "model.copy": "NAEC 是平台生态治理代币，连接能源、算力、碳与订单，让实体资产在同一透明系统中完成验证、协调与流通。",
    "model.layer": "协调层", "model.actions": "治理 / 质押 / 连接", "model.unit": "资产单位", "model.use": "核心用途",
    "tech.eyebrow": "从零部件到整机", "tech.title": "为飞机制造建立可验证的碳 DNA。", "tech.copy": "飞机制造分子级碳 DNA 协议为零部件建立链上身份。IoT 数据经可信执行环境、时序哈希与零知识证明校验，构成全生命周期碳账本。",
    "roadmap.eyebrow": "项目披露 / 从基础设施走向全球网络", "roadmap.title": "沿着同一条跑道，逐步进入巡航。", "roadmap.copy": "从监管基础与核心合约，到真实资产上链，再到跨区域合规市场扩展。",
    "global.eyebrow": "全球资本连接", "global.title": "生于新兴市场，连接全球资本。", "global.copy": "以巴基斯坦制造能力为资产源头，连接亚太与中东的合规通道，让可验证航空资产进入更广阔的市场。",
    "contact": "SkyHorizon Initiative 将新能源飞机制造、可信数据与全球资本连接为可验证的 RWA 基础设施，NAEC 为平台生态治理代币。", "back": "返回顶部",
  },
  en: {
    "nav.product": "Positioning", "nav.assets": "NAEC & Research", "nav.platform": "Technology & Disclosure", "nav.model": "Research Modules", "nav.subscribe": "NAEC Demo", "nav.technology": "Technology", "nav.roadmap": "Disclosure", "nav.mine": "My Assets", "nav.invite": "Referral Hub", "nav.soon": "Coming soon", "nav.cta": "Buy NAEC", "nav.language": "Language",
    "nav.productDesc": "How SkyHorizon Initiative anchors digital infrastructure in aircraft manufacturing", "nav.assetDesc": "See the first-phase NAEC entry and four unissued research modules", "nav.platformDesc": "See the technology stack, compliance requirements and conditional roadmap",
    "hero.title1": "Make future aviation", "hero.title2": "a verifiable asset", "hero.copy": "Anchored in new-energy aircraft manufacturing, SkyHorizon Initiative brings green power, distributed compute, carbon reductions and order revenue onchain.", "hero.explore": "Explore asset model", "hero.disclosure": "View disclosure", "hero.transition": "Every unit of real industrial value deserves a verifiable, auditable and connected digital coordinate.",
    "product.eyebrow": "SKYHORIZON INITIATIVE / RWA INFRASTRUCTURE", "product.title": "Turn aircraft manufacturing value into a verifiable asset network.", "product.copy": "SkyHorizon Initiative starts with real manufacturing, proves assets with trusted data, and connects liquidity through a coordination layer—giving green aviation a transparent, compliant digital expression.", "product.manufacturing": "Real manufacturing", "product.manufacturingCopy": "Aircraft orders, production and delivery anchor asset value.", "product.verification": "Trusted verification", "product.verificationCopy": "IoT, carbon DNA and onchain credentials record the full lifecycle.", "product.liquidity": "Global connectivity", "product.liquidityCopy": "A compliant structure connects Asia-Pacific, the Middle East and global capital.",
    "flight.eyebrow": "REAL-WORLD AIRCRAFT / AMPHIBIOUS PLATFORM", "flight.title": "From water to air, a real-world platform for next-generation aviation.", "flight.copy": "SkyHorizon Initiative connects engineering validation with a next-generation aviation vision through a real amphibious aircraft platform—making every departure visible, measurable and grounded in reality.", "flight.primaryLabel": "Real aircraft / Water validation", "flight.detailLabel": "Engineering detail / Amphibious structure", "flight.primaryAlt": "SkyHorizon Initiative amphibious aircraft resting on a blue-hour lake", "flight.detailAlt": "Wing, cockpit and float detail of the SkyHorizon Initiative amphibious aircraft",
    "manifesto.lead": "Real manufacturing. Real assets. Real verification.", "manifesto.title": "This is not a token about an aircraft.", "manifesto.titleAccent": "It is a new coordinate system for industrial value.", "manifesto.copy": "Traditional digitization improves efficiency; Web3 addresses trust and capital. SkyHorizon Initiative makes every kilowatt-hour, reduction and order programmable, auditable and globally connected.",
    "model.title": "Four real assets. One coordination layer.", "model.copy": "NAEC is the platform ecosystem governance token, connecting energy, compute, carbon and orders so real assets can be verified, coordinated and exchanged in one transparent system.", "model.layer": "Coordination", "model.actions": "Govern / Stake / Connect", "model.unit": "Asset unit", "model.use": "Core utility",
    "tech.eyebrow": "FROM COMPONENT TO AIRCRAFT", "tech.title": "A verifiable carbon DNA for aircraft manufacturing.", "tech.copy": "The molecular carbon DNA protocol creates onchain identities for components. IoT data is validated through trusted execution, temporal hashing and zero-knowledge proofs.",
    "roadmap.eyebrow": "PROJECT DISCLOSURE / FROM INFRASTRUCTURE TO GLOBAL NETWORK", "roadmap.title": "One runway, moving steadily toward cruise.", "roadmap.copy": "From regulatory foundations and core contracts to real assets onchain and cross-regional compliant markets.",
    "global.eyebrow": "GLOBAL CAPITAL CONNECTION", "global.title": "Built in emerging markets. Connected to global capital.", "global.copy": "Pakistan provides the manufacturing source while compliant routes connect Asia-Pacific and the Middle East to broader markets.", "contact": "SkyHorizon Initiative connects new-energy aircraft manufacturing, trusted data and global capital as verifiable RWA infrastructure, with NAEC as the platform ecosystem governance token.", "back": "Back to top",
  },
  "zh-Hant": {
    "nav.product": "項目定位", "nav.assets": "NAEC 與研究模組", "nav.platform": "技術與披露", "nav.model": "研究模組", "nav.subscribe": "NAEC 演示", "nav.technology": "技術底座", "nav.roadmap": "項目披露", "nav.mine": "我的資產", "nav.invite": "邀請中心", "nav.soon": "暫未開放", "nav.cta": "購買 NAEC", "nav.language": "語言", "nav.productDesc": "了解 SkyHorizon Initiative 的真實航空製造定位", "nav.assetDesc": "查看 NAEC 首期入口與四個未發行研究模組", "nav.platformDesc": "查看技術架構、合規要求與條件路線圖",
    "hero.title1": "讓未來航空", "hero.title2": "成為可驗證資產", "hero.copy": "以新能源飛機製造為真實價值錨，將綠色電力、分佈式算力、碳減排量與訂單收益權帶入鏈上。", "hero.explore": "探索資產模型", "hero.disclosure": "查看項目披露", "hero.transition": "製造業的每一份真實價值，都應擁有可驗證、可審計、可連接的數位座標。",
    "product.eyebrow": "SKYHORIZON INITIATIVE / RWA 基礎設施", "product.title": "把飛機製造的價值，拆解成可驗證的資產網絡。", "product.copy": "SkyHorizon Initiative 從真實製造出發，用可信數據證明資產，以協調層連接流動性，讓綠色航空的長期價值獲得透明、合規的數位表達。", "product.manufacturing": "真實製造", "product.manufacturingCopy": "新能源飛機訂單、生產與交付構成資產價值錨。", "product.verification": "可信驗證", "product.verificationCopy": "IoT、碳 DNA 與鏈上憑證記錄完整生命週期。", "product.liquidity": "全球連接", "product.liquidityCopy": "以合規架構連接亞太、中東與全球資本市場。",
    "flight.eyebrow": "REAL-WORLD AIRCRAFT / AMPHIBIOUS PLATFORM", "flight.title": "從水面起航，讓下一代航空進入真實世界。", "flight.copy": "SkyHorizon Initiative 以真實水上飛機平台連接工程驗證與下一代航空願景，讓每一次起航都成為可觀察、可記錄的現實進展。", "flight.primaryLabel": "實機平台 / 湖面驗證", "flight.detailLabel": "工程細節 / 水陸兩棲結構", "flight.primaryAlt": "SkyHorizon Initiative 水上飛機停泊於藍調湖面", "flight.detailAlt": "SkyHorizon Initiative 水上飛機機翼、座艙與浮筒細節",
    "manifesto.lead": "真實製造，真實資產，真實驗證。", "manifesto.title": "這不是一枚關於飛機的代幣。", "manifesto.titleAccent": "這是製造業價值的新座標系。", "manifesto.copy": "傳統數位化解決效率，Web3 解決信任與資本。SkyHorizon Initiative 讓每一次發電、每一份減排與每一筆訂單都成為可編程、可審計、可跨境連接的資產。", "model.title": "四種實體資產，匯入一個協調層。", "model.copy": "NAEC 是平台生態治理代幣，連接能源、算力、碳與訂單，讓實體資產在同一透明系統中完成驗證、協調與流通。", "model.layer": "協調層", "model.actions": "治理 / 質押 / 連接", "model.unit": "資產單位", "model.use": "核心用途",
    "tech.eyebrow": "從零部件到整機", "tech.title": "為飛機製造建立可驗證的碳 DNA。", "tech.copy": "飛機製造分子級碳 DNA 協議為零部件建立鏈上身份，構成全生命週期碳帳本。", "roadmap.eyebrow": "項目披露 / 從基礎設施走向全球網絡", "roadmap.title": "沿著同一條跑道，逐步進入巡航。", "roadmap.copy": "從監管基礎與核心合約，到真實資產上鏈，再到跨區域合規市場擴展。", "global.eyebrow": "全球資本連接", "global.title": "生於新興市場，連接全球資本。", "global.copy": "以巴基斯坦製造能力為資產源頭，連接亞太與中東的合規通道。", "contact": "SkyHorizon Initiative 將新能源飛機製造、可信數據與全球資本連接為可驗證的 RWA 基礎設施，NAEC 為平台生態治理代幣。", "back": "返回頂部",
  },
  ko: {
    "nav.product": "프로젝트 포지셔닝", "nav.assets": "NAEC 및 연구 모듈", "nav.platform": "기술 및 공시", "nav.model": "연구 모듈", "nav.subscribe": "NAEC 데모", "nav.technology": "기술 기반", "nav.roadmap": "프로젝트 공시", "nav.mine": "내 자산", "nav.invite": "초대 센터", "nav.soon": "준비 중", "nav.cta": "NAEC 구매", "nav.language": "언어", "nav.productDesc": "SkyHorizon Initiative의 실제 항공 제조 포지셔닝", "nav.assetDesc": "1단계 NAEC 진입점과 미발행 연구 모듈 4개 확인", "nav.platformDesc": "기술 구조, 규정 준수 요건 및 조건부 로드맵 확인",
    "hero.title1": "미래 항공을", "hero.title2": "검증 가능한 자산으로", "hero.copy": "신에너지 항공기 제조를 가치 앵커로 삼아 녹색 전력, 분산 컴퓨팅, 탄소 감축 및 주문 수익권을 온체인으로 연결합니다.", "hero.explore": "자산 모델 보기", "hero.disclosure": "프로젝트 공시", "hero.transition": "산업의 모든 실질 가치는 검증 가능하고 감사 가능하며 연결된 디지털 좌표를 가져야 합니다.",
    "product.eyebrow": "SKYHORIZON INITIATIVE / RWA 인프라", "product.title": "항공기 제조 가치를 검증 가능한 자산 네트워크로 전환합니다.", "product.copy": "SkyHorizon Initiative는 실제 제조에서 시작해 신뢰 데이터로 자산을 증명하고 조정 레이어로 유동성을 연결합니다.", "product.manufacturing": "실제 제조", "product.manufacturingCopy": "항공기 주문, 생산 및 인도가 자산 가치의 기준이 됩니다.", "product.verification": "신뢰 검증", "product.verificationCopy": "IoT, 탄소 DNA와 온체인 자격 증명이 전체 수명주기를 기록합니다.", "product.liquidity": "글로벌 연결", "product.liquidityCopy": "규제 준수 구조로 아시아·태평양, 중동 및 글로벌 자본을 연결합니다.",
    "flight.eyebrow": "REAL-WORLD AIRCRAFT / AMPHIBIOUS PLATFORM", "flight.title": "수면에서 이륙해 차세대 항공을 현실로 연결합니다.", "flight.copy": "SkyHorizon Initiative는 실제 수륙양용 항공기 플랫폼을 통해 엔지니어링 검증과 차세대 항공 비전을 연결합니다.", "flight.primaryLabel": "실기 플랫폼 / 수면 검증", "flight.detailLabel": "엔지니어링 디테일 / 수륙양용 구조", "flight.primaryAlt": "푸른 시간대의 호수에 정박한 SkyHorizon Initiative 수륙양용 항공기", "flight.detailAlt": "SkyHorizon Initiative 수륙양용 항공기의 날개, 조종석 및 플로트 디테일",
    "manifesto.lead": "실제 제조. 실제 자산. 실제 검증.", "manifesto.title": "항공기를 테마로 한 토큰이 아닙니다.", "manifesto.titleAccent": "산업 가치의 새로운 좌표계입니다.", "manifesto.copy": "기존 디지털화가 효율을 높였다면 Web3는 신뢰와 자본을 연결합니다.", "model.title": "네 가지 실물자산, 하나의 조정 레이어.", "model.copy": "NAEC는 플랫폼 생태계 거버넌스 토큰으로서 에너지, 컴퓨팅, 탄소 및 주문을 하나의 투명한 시스템으로 연결합니다.", "model.layer": "조정 레이어", "model.actions": "거버넌스 / 스테이킹 / 연결", "model.unit": "자산 단위", "model.use": "핵심 용도", "tech.eyebrow": "부품에서 완성기까지", "tech.title": "항공기 제조를 위한 검증 가능한 탄소 DNA.", "tech.copy": "분자 수준 탄소 DNA 프로토콜이 부품별 온체인 신원을 만들고 전체 수명주기 탄소 원장을 구성합니다.", "roadmap.eyebrow": "프로젝트 공시 / 인프라에서 글로벌 네트워크로", "roadmap.title": "하나의 활주로에서 순항을 향해 나아갑니다.", "roadmap.copy": "규제 기반과 핵심 계약에서 실물자산 온체인화와 지역 간 규제 준수 시장으로 확장합니다.", "global.eyebrow": "글로벌 자본 연결", "global.title": "신흥시장에서 시작해 글로벌 자본과 연결합니다.", "global.copy": "파키스탄 제조 역량을 자산 원천으로 삼아 아시아·태평양과 중동의 규제 준수 채널을 연결합니다.", "contact": "SkyHorizon Initiative는 신에너지 항공기 제조, 신뢰 데이터 및 글로벌 자본을 검증 가능한 RWA 인프라로 연결하며, NAEC는 플랫폼 생태계 거버넌스 토큰입니다.", "back": "맨 위로",
  },
  ja: {
    "nav.product": "プロジェクト概要", "nav.assets": "NAEC・研究モジュール", "nav.platform": "技術・開示", "nav.model": "研究モジュール", "nav.subscribe": "NAEC デモ", "nav.technology": "技術基盤", "nav.roadmap": "プロジェクト開示", "nav.mine": "保有資産", "nav.invite": "招待センター", "nav.soon": "近日公開", "nav.cta": "NAEC を購入", "nav.language": "言語", "nav.productDesc": "SkyHorizon Initiative の実航空機製造を基盤とする位置付け", "nav.assetDesc": "初期 NAEC 入口と未発行の4研究モジュールを確認", "nav.platformDesc": "技術構成、コンプライアンス要件、条件付きロードマップを見る",
    "hero.title1": "未来の航空を", "hero.title2": "検証可能な資産へ", "hero.copy": "新エネルギー航空機の製造を価値のアンカーとし、グリーン電力、分散コンピューティング、炭素削減、受注収益権をオンチェーンへ。", "hero.explore": "資産モデルを見る", "hero.disclosure": "プロジェクト開示", "hero.transition": "製造業のあらゆる実価値には、検証・監査・接続可能なデジタル座標が必要です。",
    "product.eyebrow": "SKYHORIZON INITIATIVE / RWA インフラ", "product.title": "航空機製造の価値を、検証可能な資産ネットワークへ。", "product.copy": "SkyHorizon Initiative は実際の製造から始まり、信頼データで資産を証明し、協調レイヤーで流動性を接続します。", "product.manufacturing": "実際の製造", "product.manufacturingCopy": "航空機の受注、生産、納入が資産価値を支えます。", "product.verification": "信頼検証", "product.verificationCopy": "IoT、カーボン DNA、オンチェーン証明が全ライフサイクルを記録します。", "product.liquidity": "グローバル接続", "product.liquidityCopy": "準拠構造でアジア太平洋、中東、世界の資本を接続します。",
    "flight.eyebrow": "REAL-WORLD AIRCRAFT / AMPHIBIOUS PLATFORM", "flight.title": "水面から飛び立ち、次世代航空を現実の世界へ。", "flight.copy": "SkyHorizon Initiative は実在する水陸両用航空機プラットフォームを通じ、技術検証と次世代航空のビジョンを結びます。", "flight.primaryLabel": "実機プラットフォーム / 水上検証", "flight.detailLabel": "エンジニアリング詳細 / 水陸両用構造", "flight.primaryAlt": "ブルーアワーの湖に浮かぶ SkyHorizon Initiative の水陸両用航空機", "flight.detailAlt": "SkyHorizon Initiative 水陸両用航空機の翼、操縦席、フロートの詳細",
    "manifesto.lead": "実製造、実資産、実検証。", "manifesto.title": "航空機を題材にしたトークンではありません。", "manifesto.titleAccent": "製造価値の新しい座標系です。", "manifesto.copy": "従来のデジタル化が効率を、Web3 が信頼と資本を解決します。", "model.title": "4つの実物資産を、1つの協調レイヤーへ。", "model.copy": "NAEC はプラットフォーム・エコシステムのガバナンストークンとして、エネルギー、計算資源、炭素、受注を透明なシステムで結びます。", "model.layer": "協調レイヤー", "model.actions": "ガバナンス / ステーク / 接続", "model.unit": "資産単位", "model.use": "主な用途", "tech.eyebrow": "部品から完成機まで", "tech.title": "航空機製造に検証可能なカーボン DNA を。", "tech.copy": "分子レベルのカーボン DNA プロトコルが部品のオンチェーン ID とライフサイクル台帳を構築します。", "roadmap.eyebrow": "プロジェクト開示 / インフラから世界へ", "roadmap.title": "同じ滑走路を、着実に巡航へ。", "roadmap.copy": "規制基盤と中核契約から、実物資産のオンチェーン化、地域横断市場へ拡大します。", "global.eyebrow": "グローバル資本接続", "global.title": "新興市場から、世界の資本へ。", "global.copy": "パキスタンの製造力を起点に、アジア太平洋と中東の準拠ルートを接続します。", "contact": "SkyHorizon Initiative は新エネルギー航空機製造、信頼データ、グローバル資本を検証可能な RWA インフラとして結び、NAEC はプラットフォーム・エコシステムのガバナンストークンです。", "back": "トップへ",
  },
  vi: {
    "nav.product": "Định vị dự án", "nav.assets": "NAEC & Mô-đun", "nav.platform": "Công nghệ & Công bố", "nav.model": "Mô-đun nghiên cứu", "nav.subscribe": "Bản demo NAEC", "nav.technology": "Nền tảng công nghệ", "nav.roadmap": "Công bố dự án", "nav.mine": "Tài sản của tôi", "nav.invite": "Trung tâm giới thiệu", "nav.soon": "Sắp ra mắt", "nav.cta": "Mua NAEC", "nav.language": "Ngôn ngữ", "nav.productDesc": "Định vị sản xuất hàng không thực của SkyHorizon Initiative", "nav.assetDesc": "Xem cổng NAEC giai đoạn đầu và bốn mô-đun nghiên cứu chưa phát hành", "nav.platformDesc": "Xem kiến trúc công nghệ, yêu cầu tuân thủ và lộ trình có điều kiện",
    "hero.title1": "Đưa hàng không tương lai", "hero.title2": "thành tài sản có thể xác minh", "hero.copy": "Lấy sản xuất máy bay năng lượng mới làm mỏ neo giá trị, SkyHorizon Initiative đưa điện xanh, năng lực tính toán, giảm phát thải và quyền doanh thu đơn hàng lên chuỗi.", "hero.explore": "Khám phá mô hình", "hero.disclosure": "Xem công bố", "hero.transition": "Mọi giá trị công nghiệp thực đều xứng đáng có tọa độ số có thể xác minh, kiểm toán và kết nối.",
    "product.eyebrow": "SKYHORIZON INITIATIVE / HẠ TẦNG RWA", "product.title": "Chuyển giá trị sản xuất máy bay thành mạng lưới tài sản có thể xác minh.", "product.copy": "SkyHorizon Initiative bắt đầu từ sản xuất thực, chứng minh tài sản bằng dữ liệu tin cậy và kết nối thanh khoản qua lớp điều phối.", "product.manufacturing": "Sản xuất thực", "product.manufacturingCopy": "Đơn hàng, sản xuất và bàn giao máy bay neo giữ giá trị tài sản.", "product.verification": "Xác minh tin cậy", "product.verificationCopy": "IoT, DNA carbon và chứng chỉ onchain ghi lại toàn bộ vòng đời.", "product.liquidity": "Kết nối toàn cầu", "product.liquidityCopy": "Cấu trúc tuân thủ kết nối châu Á–Thái Bình Dương, Trung Đông và vốn toàn cầu.",
    "flight.eyebrow": "REAL-WORLD AIRCRAFT / AMPHIBIOUS PLATFORM", "flight.title": "Từ mặt nước cất cánh, đưa hàng không thế hệ mới vào thế giới thực.", "flight.copy": "SkyHorizon Initiative kết nối kiểm chứng kỹ thuật với tầm nhìn hàng không thế hệ mới thông qua một nền tảng thủy phi cơ thực tế.", "flight.primaryLabel": "Nền tảng thực tế / Kiểm chứng mặt nước", "flight.detailLabel": "Chi tiết kỹ thuật / Cấu trúc lưỡng cư", "flight.primaryAlt": "Thủy phi cơ SkyHorizon Initiative trên hồ vào giờ xanh", "flight.detailAlt": "Chi tiết cánh, buồng lái và phao của thủy phi cơ SkyHorizon Initiative",
    "manifesto.lead": "Sản xuất thực. Tài sản thực. Xác minh thực.", "manifesto.title": "Đây không phải token về một chiếc máy bay.", "manifesto.titleAccent": "Đây là hệ tọa độ mới cho giá trị công nghiệp.", "manifesto.copy": "Số hóa truyền thống giải quyết hiệu quả; Web3 giải quyết niềm tin và vốn.", "model.title": "Bốn tài sản thực, một lớp điều phối.", "model.copy": "NAEC là token quản trị hệ sinh thái nền tảng, kết nối năng lượng, tính toán, carbon và đơn hàng trong một hệ thống minh bạch.", "model.layer": "Lớp điều phối", "model.actions": "Quản trị / Stake / Kết nối", "model.unit": "Đơn vị tài sản", "model.use": "Công dụng chính", "tech.eyebrow": "TỪ LINH KIỆN ĐẾN MÁY BAY", "tech.title": "DNA carbon có thể xác minh cho sản xuất máy bay.", "tech.copy": "Giao thức DNA carbon tạo danh tính onchain cho linh kiện và sổ cái carbon toàn vòng đời.", "roadmap.eyebrow": "CÔNG BỐ DỰ ÁN / TỪ HẠ TẦNG ĐẾN MẠNG LƯỚI TOÀN CẦU", "roadmap.title": "Cùng một đường băng, tiến dần đến hành trình ổn định.", "roadmap.copy": "Từ nền tảng pháp lý và hợp đồng cốt lõi đến tài sản thực onchain và thị trường xuyên khu vực.", "global.eyebrow": "KẾT NỐI VỐN TOÀN CẦU", "global.title": "Sinh ra tại thị trường mới nổi, kết nối vốn toàn cầu.", "global.copy": "Năng lực sản xuất Pakistan là nguồn tài sản, kết nối các kênh tuân thủ châu Á–Thái Bình Dương và Trung Đông.", "contact": "SkyHorizon Initiative kết nối sản xuất máy bay năng lượng mới, dữ liệu tin cậy và vốn toàn cầu thành hạ tầng RWA có thể xác minh, với NAEC là token quản trị hệ sinh thái nền tảng.", "back": "Lên đầu trang",
  },
  ur: {
    "nav.product": "منصوبے کی پوزیشننگ", "nav.assets": "NAEC اور تحقیق", "nav.platform": "ٹیکنالوجی اور انکشاف", "nav.model": "تحقیقی ماڈیولز", "nav.subscribe": "NAEC ڈیمو", "nav.technology": "ٹیکنالوجی", "nav.roadmap": "پروجیکٹ انکشاف", "nav.mine": "میرے اثاثے", "nav.invite": "دعوتی مرکز", "nav.soon": "جلد آرہا ہے", "nav.cta": "NAEC خریدیں", "nav.language": "زبان", "nav.productDesc": "SkyHorizon Initiative کی حقیقی ہوابازی مینوفیکچرنگ پوزیشننگ", "nav.assetDesc": "ابتدائی NAEC داخلہ اور چار غیر جاری شدہ تحقیقی ماڈیولز دیکھیں", "nav.platformDesc": "ٹیکنالوجی، تعمیل کی شرائط اور مشروط روڈ میپ دیکھیں",
    "hero.title1": "مستقبل کی ہوا بازی کو", "hero.title2": "قابل تصدیق اثاثہ بنائیں", "hero.copy": "نئی توانائی کے ہوائی جہاز کی تیاری کو قدر کی بنیاد بنا کر، SkyHorizon Initiative سبز بجلی، کمپیوٹنگ، کاربن کمی اور آرڈر آمدنی کو آن چین لاتا ہے۔", "hero.explore": "اثاثہ ماڈل دیکھیں", "hero.disclosure": "پروجیکٹ انکشاف", "hero.transition": "صنعتی دنیا کی ہر حقیقی قدر قابل تصدیق، قابل آڈٹ اور مربوط ڈیجیٹل شناخت کی مستحق ہے۔",
    "product.eyebrow": "SKYHORIZON INITIATIVE / RWA انفراسٹرکچر", "product.title": "ہوائی جہاز سازی کی قدر کو قابل تصدیق اثاثہ نیٹ ورک میں بدلیں۔", "product.copy": "SkyHorizon Initiative حقیقی مینوفیکچرنگ سے شروع ہوتا ہے، قابل اعتماد ڈیٹا سے اثاثے ثابت کرتا ہے اور رابطہ تہہ کے ذریعے لیکویڈیٹی جوڑتا ہے۔", "product.manufacturing": "حقیقی مینوفیکچرنگ", "product.manufacturingCopy": "ہوائی جہاز کے آرڈر، پیداوار اور ترسیل اثاثہ قدر کی بنیاد ہیں۔", "product.verification": "قابل اعتماد تصدیق", "product.verificationCopy": "IoT، کاربن DNA اور آن چین اسناد مکمل زندگی کا ریکارڈ بناتے ہیں۔", "product.liquidity": "عالمی رابطہ", "product.liquidityCopy": "قانونی ڈھانچہ ایشیا پیسیفک، مشرق وسطیٰ اور عالمی سرمائے کو جوڑتا ہے۔",
    "flight.eyebrow": "REAL-WORLD AIRCRAFT / AMPHIBIOUS PLATFORM", "flight.title": "پانی سے پرواز، اگلی نسل کی ہوا بازی کو حقیقی دنیا میں لائیں۔", "flight.copy": "SkyHorizon Initiative ایک حقیقی آبی و زمینی ہوائی جہاز پلیٹ فارم کے ذریعے انجینئرنگ تصدیق کو اگلی نسل کی ہوا بازی کے وژن سے جوڑتا ہے۔", "flight.primaryLabel": "حقیقی پلیٹ فارم / آبی تصدیق", "flight.detailLabel": "انجینئرنگ تفصیل / آبی و زمینی ساخت", "flight.primaryAlt": "نیلے وقت کی جھیل پر SkyHorizon Initiative کا آبی و زمینی ہوائی جہاز", "flight.detailAlt": "SkyHorizon Initiative کے آبی و زمینی ہوائی جہاز کے پر، کاک پٹ اور فلوٹ کی تفصیل",
    "manifesto.lead": "حقیقی تیاری۔ حقیقی اثاثے۔ حقیقی تصدیق۔", "manifesto.title": "یہ ہوائی جہاز کے بارے میں محض ٹوکن نہیں۔", "manifesto.titleAccent": "یہ صنعتی قدر کا نیا نظام ہے۔", "manifesto.copy": "روایتی ڈیجیٹلائزیشن کارکردگی حل کرتی ہے؛ Web3 اعتماد اور سرمایہ حل کرتا ہے۔", "model.title": "چار حقیقی اثاثے، ایک رابطہ تہہ۔", "model.copy": "NAEC پلیٹ فارم ایکو سسٹم کا گورننس ٹوکن ہے، جو توانائی، کمپیوٹنگ، کاربن اور آرڈرز کو ایک شفاف نظام میں جوڑتا ہے۔", "model.layer": "رابطہ تہہ", "model.actions": "گورننس / اسٹیک / رابطہ", "model.unit": "اثاثہ اکائی", "model.use": "بنیادی استعمال", "tech.eyebrow": "پرزے سے مکمل طیارے تک", "tech.title": "ہوائی جہاز سازی کے لیے قابل تصدیق کاربن DNA۔", "tech.copy": "کاربن DNA پروٹوکول پرزوں کی آن چین شناخت اور مکمل زندگی کا کاربن لیجر بناتا ہے۔", "roadmap.eyebrow": "پروجیکٹ انکشاف / انفراسٹرکچر سے عالمی نیٹ ورک تک", "roadmap.title": "ایک رن وے، مسلسل پرواز کی جانب۔", "roadmap.copy": "ضابطہ جاتی بنیاد اور بنیادی معاہدوں سے حقیقی اثاثوں کے آن چین اور بین علاقائی بازار تک۔", "global.eyebrow": "عالمی سرمایہ رابطہ", "global.title": "ابھرتی منڈیوں میں بنا، عالمی سرمائے سے جڑا۔", "global.copy": "پاکستانی مینوفیکچرنگ کو اثاثہ بنیاد بنا کر ایشیا پیسیفک اور مشرق وسطیٰ کے قانونی راستے جوڑے جاتے ہیں۔", "contact": "SkyHorizon Initiative نئی توانائی کے ہوائی جہاز، قابل اعتماد ڈیٹا اور عالمی سرمائے کو قابل تصدیق RWA انفراسٹرکچر میں جوڑتا ہے، جبکہ NAEC پلیٹ فارم ایکو سسٹم کا گورننس ٹوکن ہے۔", "back": "اوپر جائیں",
  },
};

const navigationUiMessages: Record<Locale, Record<string, string>> = {
  "zh-CN": { "nav.naec": "NAEC", "nav.primaryLabel": "主导航", "nav.openMenu": "打开导航菜单", "nav.closeMenu": "关闭导航菜单" },
  "zh-Hant": { "nav.naec": "NAEC", "nav.primaryLabel": "主導覽", "nav.openMenu": "開啟導覽選單", "nav.closeMenu": "關閉導覽選單" },
  en: { "nav.naec": "NAEC", "nav.primaryLabel": "Primary navigation", "nav.openMenu": "Open navigation menu", "nav.closeMenu": "Close navigation menu" },
  ko: { "nav.naec": "NAEC", "nav.primaryLabel": "주요 내비게이션", "nav.openMenu": "내비게이션 메뉴 열기", "nav.closeMenu": "내비게이션 메뉴 닫기" },
  ja: { "nav.naec": "NAEC", "nav.primaryLabel": "メインナビゲーション", "nav.openMenu": "ナビゲーションメニューを開く", "nav.closeMenu": "ナビゲーションメニューを閉じる" },
  vi: { "nav.naec": "NAEC", "nav.primaryLabel": "Điều hướng chính", "nav.openMenu": "Mở menu điều hướng", "nav.closeMenu": "Đóng menu điều hướng" },
  ur: { "nav.naec": "NAEC", "nav.primaryLabel": "مرکزی نیویگیشن", "nav.openMenu": "نیویگیشن مینو کھولیں", "nav.closeMenu": "نیویگیشن مینو بند کریں" },
};

type LocaleContextValue = { locale: Locale; setLocale: (locale: Locale) => void; t: (key: string) => string };
const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("zh-Hant");

  useEffect(() => {
    const saved = window.localStorage.getItem("skyhorizon-locale") as Locale | null;
    if (saved && localeOptions.some((item) => item.code === saved)) {
      window.requestAnimationFrame(() => setLocaleState(saved));
    }
  }, []);

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    window.localStorage.setItem("skyhorizon-locale", next);
  };

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ur" ? "rtl" : "ltr";
  }, [locale]);

  const value = useMemo(() => ({ locale, setLocale, t: (key: string) => navigationUiMessages[locale][key] ?? messages[locale][key] ?? navigationUiMessages["zh-Hant"][key] ?? messages["zh-Hant"][key] ?? key }), [locale]);
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) throw new Error("useLocale must be used inside LocaleProvider");
  return context;
}
