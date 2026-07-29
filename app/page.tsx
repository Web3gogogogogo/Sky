import Image from "next/image";
import AssetFlywheel, { type AssetUnit } from "./components/AssetFlywheel";
import HeroMotion from "./components/HeroMotion";
import SubscriptionDemo from "./components/SubscriptionDemo";

const assetUnits: AssetUnit[] = [
  {
    symbol: "PWR",
    name: "绿电权益",
    unit: "1 kWh",
    detail: "锚定可验证绿色电力生产权，连接制造、VPP 与链上能源市场。",
  },
  {
    symbol: "COMP",
    name: "算力期货",
    unit: "GPU / ASIC",
    detail: "将闲置清洁能源转化为可计量算力，协调能源供给与计算需求。",
  },
  {
    symbol: "CARB",
    name: "碳资产",
    unit: "1 tCO₂e",
    detail: "锚定核证减排量，为飞机制造建立可追溯、可交易的碳账本。",
  },
  {
    symbol: "ORDR",
    name: "订单收益权",
    unit: "Aircraft RWA",
    detail: "锚定飞机销售合同收益，支持合规融资与透明分配。",
  },
];

const milestones = [
  {
    time: "M1-M6",
    title: "建立信任",
    detail: "搭建核心合约与合规基础，完成 NAEC 初始生态建设。",
  },
  {
    time: "M7-M18",
    title: "资产上链",
    detail: "推动订单、绿电、碳信用与算力资产进入可验证系统。",
  },
  {
    time: "M19-M36",
    title: "全球扩展",
    detail: "连接跨区域合规市场，逐步形成生态自持续能力。",
  },
];

const hubs = [
  ["PAKISTAN", "制造与资产源头"],
  ["SINGAPORE", "亚太合规连接"],
  ["HONG KONG", "国际资本通道"],
  ["DUBAI", "中东市场枢纽"],
];

export default function Home() {
  return (
    <main>
      <HeroMotion />

      <section className="manifesto">
        <div className="shell manifesto-grid">
          <div>
            <p className="manifesto-lead">真实制造，真实资产，真实验证。</p>
            <h2>
              这不是一枚关于飞机的代币。
              <br />
              这是制造业价值的<span>新坐标系。</span>
            </h2>
          </div>
          <div className="manifesto-copy">
            <p>
              传统数字化解决效率，Web3 解决信任与资本。NEAM
              让每一次发电、每一份减排与每一笔订单都成为可编程、可审计、可跨境连接的资产。
            </p>
            <div className="project-facts">
              <div>
                <span>资产与生态代币</span>
                <strong>5</strong>
              </div>
              <div>
                <span>核心技术方向</span>
                <strong>6</strong>
              </div>
              <div>
                <span>规划落地周期</span>
                <strong>36M</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <AssetFlywheel assets={assetUnits} />

      <SubscriptionDemo />

      <section className="technology" id="technology">
        <div className="shell technology-grid">
          <div className="technology-copy">
            <p className="statement-line">从零部件到整机</p>
            <h2>为飞机制造建立可验证的碳 DNA。</h2>
            <p>
              飞机制造分子级碳 DNA 协议为零部件建立链上身份。IoT
              数据经可信执行环境、时序哈希与零知识证明校验，构成全生命周期碳账本。
            </p>
            <div className="technology-notes">
              <div>
                <strong>身份</strong>
                <span>零部件级链上身份</span>
              </div>
              <div>
                <strong>验证</strong>
                <span>生产数据多层校验</span>
              </div>
              <div>
                <strong>合规</strong>
                <span>CBAM 数据接口</span>
              </div>
            </div>
          </div>

          <figure className="industrial-figure">
            <Image
              alt="新能源飞机碳纤维部件与传感追踪细节"
              height={1050}
              sizes="(max-width: 900px) 100vw, 58vw"
              src="/neam-carbon-dna.webp"
              unoptimized
              width={1400}
            />
            <figcaption>
              <span>材料身份</span>
              <strong>链上可验证</strong>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="roadmap shell" id="roadmap">
        <header className="roadmap-heading">
          <p className="statement-line">项目披露 / 从基础设施走向全球网络</p>
          <h2>沿着同一条跑道，逐步进入巡航。</h2>
          <p>从监管基础与核心合约，到真实资产上链，再到跨区域合规市场扩展。</p>
        </header>

        <div className="runway">
          {milestones.map((milestone) => (
            <article key={milestone.title}>
              <time>{milestone.time}</time>
              <h3>{milestone.title}</h3>
              <p>{milestone.detail}</p>
            </article>
          ))}
        </div>
        <p className="forecast-note">
          项目披露中的阶段与周期为白皮书规划目标，不代表收益承诺。实际进度受监管、制造与市场条件影响。
        </p>
      </section>

      <section className="global-section">
        <Image
          alt=""
          className="global-background"
          fill
          sizes="100vw"
          src="/neam-global-routes.webp"
          unoptimized
        />
        <div aria-hidden="true" className="global-overlay" />
        <div className="shell global-content">
          <div>
            <p className="statement-line">全球资本连接</p>
            <h2>生于新兴市场，连接全球资本。</h2>
            <p>
              以巴基斯坦制造能力为资产源头，连接亚太与中东的合规通道，让可验证航空资产进入更广阔的市场。
            </p>
          </div>
          <div className="hubs" aria-label="全球市场枢纽">
            {hubs.map(([city, role]) => (
              <div key={city}>
                <strong>{city}</strong>
                <span>{role}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="shell contact-inner">
          <p>NEAM 将新能源飞机制造、可信数据与全球资本连接为可验证的 RWA 基础设施。</p>
          <a href="#top">
            返回顶部 <span aria-hidden="true">↑</span>
          </a>
        </div>
      </section>
    </main>
  );
}
