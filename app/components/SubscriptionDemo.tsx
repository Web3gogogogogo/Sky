"use client";

import { useEffect, useMemo, useState } from "react";
import { useLocale, type Locale } from "./LocaleProvider";

const BSC_TESTNET_CHAIN_ID = "0x61";

type EthereumRequest = {
  method: string;
  params?: unknown[];
};

type EthereumProvider = {
  on?: (event: string, handler: (...args: unknown[]) => void) => void;
  removeListener?: (event: string, handler: (...args: unknown[]) => void) => void;
  request: (request: EthereumRequest) => Promise<unknown>;
};

type ProviderError = Error & {
  code?: number;
};

type DemoReceipt = {
  amount: string;
  createdAt: string;
  id: string;
  token: "USDT" | "BNB";
  wallet: string;
};

type SubscriptionCopy = {
  title: string; copy: string; steps: string[]; wallet: string; network: string; ready: string; switch: string; waiting: string;
  connect: string; reconnect: string; connecting: string; choose: string; stable: string; native: string; amount: string; exampleUsdt: string;
  exampleBnb: string; submit: string; success: string; demoId: string; time: string; receiptNote: string; disclaimer: string;
  invalid: string; connectFirst: string; noWallet: string; canceled: string; missingNetwork: string; failed: string; disconnected: string; wrongNetwork: string;
};

const subscriptionCopy: Record<Locale, SubscriptionCopy> = {
  "zh-CN": { title: "连接测试钱包，预演 NAEC 认购路径。", copy: "使用 BSC 测试网体验以 USDT 或 BNB 参与 NAEC 的流程。当前版本只验证交互，不发起授权、转账或认购交易。", steps: ["连接兼容 EIP-1193 的浏览器钱包", "确认并切换至 BSC 测试网", "选择 USDT 或 BNB 并生成本地演示结果"], wallet: "钱包", network: "网络", ready: "BSC 测试网", switch: "需要切换", waiting: "等待连接", connect: "连接钱包", reconnect: "重新连接钱包", connecting: "正在连接…", choose: "选择支付币种", stable: "稳定币", native: "BNB Chain 原生资产", amount: "模拟认购金额", exampleUsdt: "例如 1,000", exampleBnb: "例如 0.25", submit: "提交模拟认购", success: "模拟提交成功", demoId: "演示编号", time: "时间", receiptNote: "未产生链上交易、扣款或真实代币。", disclaimer: "演示结果仅保存在当前页面，不构成正式认购、投资邀约或收益承诺。", invalid: "请输入大于 0 的金额。", connectFirst: "请先连接钱包，再提交模拟认购。", noWallet: "未检测到浏览器钱包。", canceled: "你已取消钱包操作。", missingNetwork: "钱包尚未添加 BSC 测试网。", failed: "钱包连接失败，请检查钱包状态后重试。", disconnected: "钱包已断开，请重新连接。", wrongNetwork: "当前网络不是 BSC 测试网，请切换后继续。" },
  "zh-Hant": { title: "連接測試錢包，預演 NAEC 認購路徑。", copy: "使用 BSC 測試網體驗以 USDT 或 BNB 參與 NAEC 的流程。目前版本只驗證互動，不發起授權、轉帳或認購交易。", steps: ["連接相容 EIP-1193 的瀏覽器錢包", "確認並切換至 BSC 測試網", "選擇 USDT 或 BNB 並產生本機演示結果"], wallet: "錢包", network: "網路", ready: "BSC 測試網", switch: "需要切換", waiting: "等待連接", connect: "連接錢包", reconnect: "重新連接錢包", connecting: "正在連接…", choose: "選擇支付幣種", stable: "穩定幣", native: "BNB Chain 原生資產", amount: "模擬認購金額", exampleUsdt: "例如 1,000", exampleBnb: "例如 0.25", submit: "提交模擬認購", success: "模擬提交成功", demoId: "演示編號", time: "時間", receiptNote: "未產生鏈上交易、扣款或真實代幣。", disclaimer: "演示結果僅保存在目前頁面，不構成正式認購、投資邀約或收益承諾。", invalid: "請輸入大於 0 的金額。", connectFirst: "請先連接錢包，再提交模擬認購。", noWallet: "未偵測到瀏覽器錢包。", canceled: "你已取消錢包操作。", missingNetwork: "錢包尚未新增 BSC 測試網。", failed: "錢包連接失敗，請檢查狀態後重試。", disconnected: "錢包已斷開，請重新連接。", wrongNetwork: "目前網路不是 BSC 測試網，請切換後繼續。" },
  en: { title: "Connect a test wallet and preview the NAEC subscription path.", copy: "Experience a planned NAEC flow with USDT or BNB on BSC testnet. This demo never approves tokens, transfers funds or calls a subscription contract.", steps: ["Connect an EIP-1193 browser wallet", "Confirm and switch to BSC testnet", "Choose USDT or BNB and create a local demo result"], wallet: "Wallet", network: "Network", ready: "BSC testnet", switch: "Switch required", waiting: "Waiting", connect: "Connect wallet", reconnect: "Reconnect wallet", connecting: "Connecting…", choose: "Choose payment asset", stable: "Stablecoin", native: "BNB Chain native asset", amount: "Demo subscription amount", exampleUsdt: "e.g. 1,000", exampleBnb: "e.g. 0.25", submit: "Submit demo", success: "Demo submitted", demoId: "Demo ID", time: "Time", receiptNote: "No onchain transaction, charge or real token was created.", disclaimer: "Results remain only on this page. This is not a live subscription, investment invitation or return promise.", invalid: "Enter an amount greater than zero.", connectFirst: "Connect a wallet before submitting the demo.", noWallet: "No browser wallet was detected.", canceled: "The wallet action was canceled.", missingNetwork: "BSC testnet has not been added to this wallet.", failed: "Wallet connection failed. Check the wallet and try again.", disconnected: "Wallet disconnected. Please reconnect.", wrongNetwork: "Switch to BSC testnet to continue." },
  ko: { title: "테스트 지갑으로 NAEC 참여 경로를 미리 확인하세요.", copy: "BSC 테스트넷에서 USDT 또는 BNB를 사용하는 계획된 NAEC 흐름을 체험합니다. 승인·전송·실제 계약 호출은 없습니다.", steps: ["EIP-1193 지갑 연결", "BSC 테스트넷 확인·전환", "USDT 또는 BNB 선택 후 로컬 결과 생성"], wallet: "지갑", network: "네트워크", ready: "BSC 테스트넷", switch: "전환 필요", waiting: "연결 대기", connect: "지갑 연결", reconnect: "다시 연결", connecting: "연결 중…", choose: "결제 자산 선택", stable: "스테이블코인", native: "BNB Chain 기본 자산", amount: "데모 참여 금액", exampleUsdt: "예: 1,000", exampleBnb: "예: 0.25", submit: "데모 제출", success: "데모 제출 완료", demoId: "데모 ID", time: "시간", receiptNote: "온체인 거래, 결제 또는 실제 토큰이 생성되지 않았습니다.", disclaimer: "결과는 현재 페이지에만 남으며 실제 청약, 투자 초대 또는 수익 약속이 아닙니다.", invalid: "0보다 큰 금액을 입력하세요.", connectFirst: "먼저 지갑을 연결하세요.", noWallet: "브라우저 지갑을 찾지 못했습니다.", canceled: "지갑 작업이 취소되었습니다.", missingNetwork: "BSC 테스트넷이 지갑에 없습니다.", failed: "지갑 연결에 실패했습니다.", disconnected: "지갑 연결이 해제되었습니다.", wrongNetwork: "BSC 테스트넷으로 전환하세요." },
  ja: { title: "テストウォレットで NAEC 参加経路を確認。", copy: "BSC テストネットで USDT または BNB を使う計画中の NAEC フローを体験します。承認、送金、実契約呼出しはありません。", steps: ["EIP-1193 ウォレット接続", "BSC テストネット確認・切替", "USDT または BNB を選びローカル結果を生成"], wallet: "ウォレット", network: "ネットワーク", ready: "BSC テストネット", switch: "切替が必要", waiting: "接続待ち", connect: "ウォレット接続", reconnect: "再接続", connecting: "接続中…", choose: "支払資産を選択", stable: "ステーブルコイン", native: "BNB Chain ネイティブ", amount: "デモ参加額", exampleUsdt: "例 1,000", exampleBnb: "例 0.25", submit: "デモを送信", success: "デモ送信完了", demoId: "デモ ID", time: "時刻", receiptNote: "オンチェーン取引、課金、実トークンは発生しません。", disclaimer: "結果はこのページ内のみ。実購入、投資勧誘、収益約束ではありません。", invalid: "0より大きい金額を入力してください。", connectFirst: "先にウォレットを接続してください。", noWallet: "ブラウザウォレットが見つかりません。", canceled: "操作がキャンセルされました。", missingNetwork: "BSC テストネットが未追加です。", failed: "ウォレット接続に失敗しました。", disconnected: "ウォレットが切断されました。", wrongNetwork: "BSC テストネットへ切り替えてください。" },
  vi: { title: "Kết nối ví thử nghiệm và xem trước luồng NAEC.", copy: "Trải nghiệm luồng NAEC dự kiến bằng USDT hoặc BNB trên BSC testnet. Demo không cấp quyền, chuyển tiền hoặc gọi hợp đồng.", steps: ["Kết nối ví EIP-1193", "Xác nhận và chuyển sang BSC testnet", "Chọn USDT hoặc BNB và tạo kết quả cục bộ"], wallet: "Ví", network: "Mạng", ready: "BSC testnet", switch: "Cần chuyển", waiting: "Đang chờ", connect: "Kết nối ví", reconnect: "Kết nối lại", connecting: "Đang kết nối…", choose: "Chọn tài sản thanh toán", stable: "Stablecoin", native: "Tài sản gốc BNB Chain", amount: "Số tiền demo", exampleUsdt: "ví dụ 1.000", exampleBnb: "ví dụ 0,25", submit: "Gửi demo", success: "Đã gửi demo", demoId: "Mã demo", time: "Thời gian", receiptNote: "Không có giao dịch, khấu trừ hoặc token thật.", disclaimer: "Kết quả chỉ tồn tại trên trang; không phải đăng ký thật, lời mời đầu tư hay cam kết lợi nhuận.", invalid: "Nhập số tiền lớn hơn 0.", connectFirst: "Hãy kết nối ví trước.", noWallet: "Không phát hiện ví trình duyệt.", canceled: "Thao tác ví đã bị hủy.", missingNetwork: "Ví chưa có BSC testnet.", failed: "Kết nối ví thất bại.", disconnected: "Ví đã ngắt kết nối.", wrongNetwork: "Hãy chuyển sang BSC testnet." },
  ur: { title: "ٹیسٹ والٹ جوڑ کر NAEC شرکت کا راستہ دیکھیں۔", copy: "BSC ٹیسٹ نیٹ پر USDT یا BNB کے ساتھ منصوبہ بند NAEC بہاؤ آزمائیں۔ کوئی منظوری، رقم منتقلی یا اصل کنٹریکٹ کال نہیں۔", steps: ["EIP-1193 والٹ جوڑیں", "BSC ٹیسٹ نیٹ کی تصدیق و تبدیلی", "USDT یا BNB منتخب کر کے مقامی نتیجہ بنائیں"], wallet: "والٹ", network: "نیٹ ورک", ready: "BSC ٹیسٹ نیٹ", switch: "تبدیلی درکار", waiting: "انتظار", connect: "والٹ جوڑیں", reconnect: "دوبارہ جوڑیں", connecting: "جڑ رہا ہے…", choose: "ادائیگی اثاثہ", stable: "اسٹیبل کوائن", native: "BNB Chain اصل اثاثہ", amount: "ڈیمو رقم", exampleUsdt: "مثلاً 1,000", exampleBnb: "مثلاً 0.25", submit: "ڈیمو جمع کریں", success: "ڈیمو مکمل", demoId: "ڈیمو ID", time: "وقت", receiptNote: "کوئی آن چین لین دین، کٹوتی یا اصل ٹوکن نہیں۔", disclaimer: "نتیجہ صرف اس صفحے پر؛ اصل خرید، سرمایہ کاری دعوت یا منافع وعدہ نہیں۔", invalid: "صفر سے زیادہ رقم درج کریں۔", connectFirst: "پہلے والٹ جوڑیں۔", noWallet: "براؤزر والٹ نہیں ملا۔", canceled: "والٹ عمل منسوخ ہوا۔", missingNetwork: "BSC ٹیسٹ نیٹ شامل نہیں۔", failed: "والٹ رابطہ ناکام۔", disconnected: "والٹ منقطع ہے۔", wrongNetwork: "BSC ٹیسٹ نیٹ منتخب کریں۔" },
};

declare global {
  interface Window {
    ethereum?: EthereumProvider;
  }
}

function compactAddress(address: string) {
  return `${address.slice(0, 6)}…${address.slice(-4)}`;
}

function messageForProviderError(error: unknown, labels: SubscriptionCopy) {
  const providerError = error as ProviderError;

  if (providerError.code === 4001) {
    return labels.canceled;
  }

  if (providerError.code === 4902) {
    return labels.missingNetwork;
  }

  return providerError.message || labels.failed;
}

export default function SubscriptionDemo() {
  const { locale } = useLocale();
  const labels = subscriptionCopy[locale];
  const [account, setAccount] = useState("");
  const [amount, setAmount] = useState("");
  const [paymentToken, setPaymentToken] = useState<"USDT" | "BNB">("USDT");
  const [chainId, setChainId] = useState("");
  const [error, setError] = useState("");
  const [isConnecting, setIsConnecting] = useState(false);
  const [receipt, setReceipt] = useState<DemoReceipt | null>(null);

  const isCorrectNetwork = chainId.toLowerCase() === BSC_TESTNET_CHAIN_ID;
  const formattedAccount = useMemo(
    () => (account ? compactAddress(account) : labels.waiting),
    [account, labels.waiting],
  );

  useEffect(() => {
    const provider = window.ethereum;
    if (!provider) return;

    const handleAccountsChanged = (...args: unknown[]) => {
      const accounts = Array.isArray(args[0]) ? (args[0] as string[]) : [];
      setAccount(accounts[0] ?? "");
      setReceipt(null);
      setError(accounts.length ? "" : labels.disconnected);
    };

    const handleChainChanged = (...args: unknown[]) => {
      const nextChainId = typeof args[0] === "string" ? args[0] : "";
      setChainId(nextChainId);
      setReceipt(null);
      setError(
        nextChainId.toLowerCase() === BSC_TESTNET_CHAIN_ID
          ? ""
          : labels.wrongNetwork,
      );
    };

    provider.on?.("accountsChanged", handleAccountsChanged);
    provider.on?.("chainChanged", handleChainChanged);

    void Promise.all([
      provider.request({ method: "eth_accounts" }),
      provider.request({ method: "eth_chainId" }),
    ])
      .then(([accounts, currentChainId]) => {
        if (Array.isArray(accounts) && typeof accounts[0] === "string") {
          setAccount(accounts[0]);
        }
        if (typeof currentChainId === "string") {
          setChainId(currentChainId);
        }
      })
      .catch(() => {
        // The explicit connection action below presents actionable errors.
      });

    return () => {
      provider.removeListener?.("accountsChanged", handleAccountsChanged);
      provider.removeListener?.("chainChanged", handleChainChanged);
    };
  }, [labels.disconnected, labels.wrongNetwork]);

  async function switchToBscTestnet(provider: EthereumProvider) {
    await provider.request({
      method: "wallet_switchEthereumChain",
      params: [{ chainId: BSC_TESTNET_CHAIN_ID }],
    });
    setChainId(BSC_TESTNET_CHAIN_ID);
  }

  async function connectWallet() {
    const provider = window.ethereum;
    setError("");
    setReceipt(null);

    if (!provider) {
      setError(labels.noWallet);
      return;
    }

    setIsConnecting(true);
    try {
      const accounts = await provider.request({ method: "eth_requestAccounts" });
      const connectedAccount =
        Array.isArray(accounts) && typeof accounts[0] === "string" ? accounts[0] : "";
      if (!connectedAccount) {
        throw new Error(labels.failed);
      }

      setAccount(connectedAccount);
      const currentChainId = await provider.request({ method: "eth_chainId" });
      if (typeof currentChainId !== "string") {
        throw new Error(labels.failed);
      }

      setChainId(currentChainId);
      if (currentChainId.toLowerCase() !== BSC_TESTNET_CHAIN_ID) {
        await switchToBscTestnet(provider);
      }
    } catch (providerError) {
      setError(messageForProviderError(providerError, labels));
    } finally {
      setIsConnecting(false);
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setReceipt(null);

    const numericAmount = Number(amount);
    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      setError(labels.invalid);
      return;
    }

    if (!account) {
      setError(labels.connectFirst);
      return;
    }

    if (!isCorrectNetwork) {
      const provider = window.ethereum;
      if (!provider) {
        setError(labels.noWallet);
        return;
      }

      try {
        await switchToBscTestnet(provider);
      } catch (providerError) {
        setError(messageForProviderError(providerError, labels));
        return;
      }
    }

    setReceipt({
      amount: numericAmount.toLocaleString("en-US", {
        maximumFractionDigits: 6,
      }),
      createdAt: new Intl.DateTimeFormat(locale, {
        dateStyle: "medium",
        timeStyle: "short",
      }).format(new Date()),
      id: `SKY-DEMO-${Date.now().toString(36).toUpperCase()}`,
      token: paymentToken,
      wallet: account,
    });
  }

  return (
    <section className="subscription" id="subscribe">
      <div className="shell subscription-grid">
        <div className="subscription-copy">
          <p className="statement-line">NAEC TESTNET SUBSCRIPTION DEMO</p>
          <h2>{labels.title}</h2>
          <p>{labels.copy}</p>

          <div className="subscription-flags" aria-label="演示環境">
            <span>{labels.ready}</span>
            <span>USDT</span>
            <span>BNB</span>
            <span>演示模式</span>
          </div>

          <dl className="subscription-steps">
            <div>
              <dt>01</dt>
              <dd>{labels.steps[0]}</dd>
            </div>
            <div>
              <dt>02</dt>
              <dd>{labels.steps[1]}</dd>
            </div>
            <div>
              <dt>03</dt>
              <dd>{labels.steps[2]}</dd>
            </div>
          </dl>
        </div>

        <div className="subscription-console">
          <div className="console-status">
            <div>
              <span>{labels.wallet}</span>
              <strong title={account || undefined}>{formattedAccount}</strong>
            </div>
            <div>
              <span>{labels.network}</span>
              <strong className={isCorrectNetwork ? "status-ready" : undefined}>
                {isCorrectNetwork ? labels.ready : chainId ? labels.switch : labels.waiting}
              </strong>
            </div>
          </div>

          <button
            className="wallet-button"
            disabled={isConnecting}
            onClick={connectWallet}
            type="button"
          >
            {isConnecting ? labels.connecting : account ? labels.reconnect : labels.connect}
            <span aria-hidden="true">↗</span>
          </button>

          <form className="subscription-form" onSubmit={handleSubmit}>
            <fieldset className="token-selector">
              <legend>{labels.choose}</legend>
              <div>
                {(["USDT", "BNB"] as const).map((token) => (
                  <button
                    aria-pressed={paymentToken === token}
                    key={token}
                    onClick={() => {
                      setPaymentToken(token);
                      setAmount("");
                      setError("");
                      setReceipt(null);
                    }}
                    type="button"
                  >
                    <span>{token === "USDT" ? "₮" : "◆"}</span>
                    <strong>{token}</strong>
                    <small>{token === "USDT" ? labels.stable : labels.native}</small>
                  </button>
                ))}
              </div>
            </fieldset>
            <label htmlFor="subscription-amount">{labels.amount}</label>
            <div className="amount-field">
              <input
                autoComplete="off"
                id="subscription-amount"
                inputMode="decimal"
                min="0"
                onChange={(event) => {
                  setAmount(event.target.value);
                  setError("");
                  setReceipt(null);
                }}
                placeholder={paymentToken === "USDT" ? labels.exampleUsdt : labels.exampleBnb}
                step="any"
                type="number"
                value={amount}
              />
              <span>{paymentToken}</span>
            </div>
            <button className="demo-submit" type="submit">
              {labels.submit}
              <span aria-hidden="true">→</span>
            </button>
          </form>

          <div aria-live="polite" className="subscription-feedback">
            {error ? <p className="subscription-error">{error}</p> : null}
            {receipt ? (
              <div className="demo-receipt">
                <div>
                  <span>{labels.success}</span>
                  <strong>{receipt.amount} {receipt.token}</strong>
                </div>
                <dl>
                  <div>
                    <dt>{labels.demoId}</dt>
                    <dd>{receipt.id}</dd>
                  </div>
                  <div>
                    <dt>{labels.wallet}</dt>
                    <dd>{compactAddress(receipt.wallet)}</dd>
                  </div>
                  <div>
                    <dt>{labels.time}</dt>
                    <dd>{receipt.createdAt}</dd>
                  </div>
                </dl>
                <p>{labels.receiptNote}</p>
              </div>
            ) : null}
          </div>

          <p className="demo-disclaimer">
            {labels.disclaimer}
          </p>
        </div>
      </div>
    </section>
  );
}
