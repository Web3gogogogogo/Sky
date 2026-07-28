const tokenData = [
  {
    symbol: "PWR",
    name: "绿电权益",
    unit: "1 kWh",
    detail: "以可验证绿色电力生产权为锚，连接制造、VPP 与链上能源市场。",
  },
  {
    symbol: "COMP",
    name: "算力期货",
    unit: "GPU / ASIC",
    detail: "将闲置清洁能源转化为可计量算力，使能源与计算需求动态对冲。",
  },
  {
    symbol: "CARB",
    name: "碳资产",
    unit: "1 tCO₂e",
    detail: "以核证减排量为基础，为飞机制造建立可追溯、可交易的碳账本。",
  },
  {
    symbol: "ORDR",
    name: "订单收益权",
    unit: "Aircraft RWA",
    detail: "将飞机销售合同收益拆分为透明凭证，支持合规融资与自动分配。",
  },
];

const milestones = [
  ["M1—M6", "MVP", "基础架构与信任建立", "核心合约 · SECP 沙盒 · NAEC 私募"],
  ["M7—M18", "PILOT", "四类资产进入链上", "首批 ORDR · VPP · 碳信用 · 算力市场"],
  ["M19—M36", "SCALE", "全球市场与生态自持续", "合规二级市场 · GMV 目标 · DAO 治理"],
];

function ArrowIcon() {
  return <span aria-hidden="true">↗</span>;
}

export default function Home() {
  return (
    <main>
      <section className="hero" id="top">
        <div className="hero-grain" />
        <div className="hero-flight" aria-hidden="true">
          <div className="aircraft-image" />
          <div className="flight-streak streak-one" />
          <div className="flight-streak streak-two" />
        </div>

        <nav className="nav shell" aria-label="主导航">
          <a className="brand" href="#top" aria-label="NEAM 首页">
            <span className="brand-mark">N</span>
            <span>NEAM</span>
          </a>
          <div className="nav-links">
            <a href="#model">资产模型</a>
            <a href="#technology">技术底座</a>
            <a href="#roadmap">路线图</a>
          </div>
          <a className="nav-cta" href="#contact">
            查看项目 <ArrowIcon />
          </a>
        </nav>

        <div className="hero-content shell">
          <div className="eyebrow">
            <span className="pulse-dot" />
            NEW ENERGY AIRCRAFT · REAL WORLD ASSETS
          </div>
          <h1>
            让未来航空
            <br />
            成为<span>可验证资产</span>
          </h1>
          <p className="hero-copy">
            以新能源飞机制造为真实价值锚，将绿色电力、分布式算力、碳减排量与订单收益权带入链上。
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#model">
              探索资产闭环 <ArrowIcon />
            </a>
            <a className="text-link" href="#roadmap">
              查看 36 个月路线图 <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>

        <div className="hero-footer shell">
          <div className="telemetry">
            <span>FLIGHT SYSTEM</span>
            <strong>NEAM // 001</strong>
          </div>
          <div className="hero-metrics">
            <div>
              <strong>5</strong>
              <span>资产与生态代币</span>
            </div>
            <div>
              <strong>6</strong>
              <span>核心技术创新</span>
            </div>
            <div>
              <strong>36M</strong>
              <span>阶段化落地周期</span>
            </div>
          </div>
        </div>
      </section>

      <section className="manifesto section shell">
        <div className="section-kicker">01 / THE THESIS</div>
        <div className="manifesto-grid">
          <h2>
            这不是一枚关于飞机的代币。
            <br />
            这是制造业价值的<span>新坐标系。</span>
          </h2>
          <div className="manifesto-copy">
            <p>
              传统数字化解决效率，Web3 解决信任与资本。NEAM
              让每一次发电、每一份减排与每一笔订单都成为可编程、可审计、可跨境流通的资产。
            </p>
            <div className="micro-stats">
              <div><span>制造基地</span><strong>Pakistan</strong></div>
              <div><span>核心市场</span><strong>Emerging Markets</strong></div>
            </div>
          </div>
        </div>
      </section>

      <section className="asset-model section" id="model">
        <div className="shell">
          <div className="section-head">
            <div>
              <div className="section-kicker">02 / RWA ENGINE</div>
              <h2>四种实体资产，<br />一个自洽飞轮。</h2>
            </div>
            <p>
              以 NAEC 作为生态治理与价值协调层，让能源、算力、碳与订单在同一透明系统中持续循环。
            </p>
          </div>

          <div className="flywheel">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="flywheel-center">
              <span>ECOSYSTEM</span>
              <strong>NAEC</strong>
              <small>GOVERN · STAKE · CONNECT</small>
            </div>
            <div className="orbit-label label-energy">PWR<br /><span>ENERGY</span></div>
            <div className="orbit-label label-compute">COMP<br /><span>COMPUTE</span></div>
            <div className="orbit-label label-carbon">CARB<br /><span>CARBON</span></div>
            <div className="orbit-label label-order">ORDR<br /><span>ORDERS</span></div>
          </div>

          <div className="token-grid">
            {tokenData.map((token, index) => (
              <article className="token-card" key={token.symbol}>
                <div className="token-top">
                  <span className="token-number">0{index + 1}</span>
                  <span className="token-unit">{token.unit}</span>
                </div>
                <div>
                  <h3>{token.symbol}</h3>
                  <h4>{token.name}</h4>
                </div>
                <p>{token.detail}</p>
                <div className="card-line" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="technology section" id="technology">
        <div className="shell tech-grid">
          <div className="tech-copy">
            <div className="section-kicker">03 / CARBON DNA</div>
            <h2>从一颗铆钉，<br />追踪到一架飞机。</h2>
            <p>
              飞机制造分子级碳 DNA 协议，为零部件建立链上身份。IoT
              数据经可信执行环境、时序哈希与零知识证明校验，构成不可篡改的全生命周期碳账本。
            </p>
            <ul>
              <li><span>01</span> 零部件级链上身份</li>
              <li><span>02</span> 生产数据多层验证</li>
              <li><span>03</span> CBAM 合规数据接口</li>
            </ul>
          </div>

          <div className="carbon-console" aria-label="碳数据可视化示意">
            <div className="console-top">
              <span>LIVE ASSET TELEMETRY</span>
              <span className="online">● VERIFIED</span>
            </div>
            <div className="wireframe-plane">
              <div className="plane-body" />
              <div className="plane-wing wing-left" />
              <div className="plane-wing wing-right" />
              <div className="scan-line" />
              <span className="node node-a">A12</span>
              <span className="node node-b">B08</span>
              <span className="node node-c">C24</span>
            </div>
            <div className="console-data">
              <div><span>ASSET ID</span><strong>NEAM-001-A</strong></div>
              <div><span>ENERGY SOURCE</span><strong>100% RENEWABLE</strong></div>
              <div><span>DATA INTEGRITY</span><strong>99.98%</strong></div>
            </div>
          </div>
        </div>
      </section>

      <section className="roadmap section shell" id="roadmap">
        <div className="section-head">
          <div>
            <div className="section-kicker">04 / FLIGHT PLAN</div>
            <h2>三阶段，进入巡航高度。</h2>
          </div>
          <p>从监管基础与核心合约，到真实资产上链，再到跨区域合规市场扩展。</p>
        </div>
        <div className="timeline">
          {milestones.map(([time, phase, title, details], index) => (
            <article className="timeline-item" key={phase}>
              <div className="timeline-marker"><span>{index + 1}</span></div>
              <div className="timeline-time">{time}</div>
              <div className="timeline-main">
                <span>{phase}</span>
                <h3>{title}</h3>
                <p>{details}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="forecast-note">
          * 路线图、规模与财务数据均为白皮书规划目标，不代表收益承诺；实际进度受监管、制造与市场条件影响。
        </p>
      </section>

      <section className="global-section">
        <div className="world-grid" aria-hidden="true" />
        <div className="shell global-content">
          <div className="section-kicker">05 / GLOBAL BY DESIGN</div>
          <h2>生于新兴市场，<br />连接全球资本。</h2>
          <p>
            巴基斯坦制造能力 × CPEC 基础设施 × 离岸资产隔离 ×
            新加坡、香港与迪拜合规通道。
          </p>
          <div className="cities">
            <span>ISLAMABAD</span>
            <span>SINGAPORE</span>
            <span>HONG KONG</span>
            <span>DUBAI</span>
          </div>
        </div>
      </section>

      <section className="contact section" id="contact">
        <div className="shell contact-inner">
          <div>
            <div className="section-kicker">READY FOR TAKEOFF</div>
            <h2>共同定义绿色航空的<br />下一条价值曲线。</h2>
          </div>
          <a className="contact-button" href="mailto:project@neam.aero">
            <span>CONTACT PROJECT</span>
            <ArrowIcon />
          </a>
        </div>
      </section>

      <footer>
        <div className="shell footer-inner">
          <div className="brand">
            <span className="brand-mark">N</span>
            <span>NEAM</span>
          </div>
          <p>New Energy Aircraft Manufacturing Project · Web3 RWA Infrastructure</p>
          <span>© 2026 NEAM</span>
        </div>
      </footer>
    </main>
  );
}
