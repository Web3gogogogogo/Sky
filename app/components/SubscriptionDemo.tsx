"use client";

import { useEffect, useMemo, useState } from "react";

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

declare global {
  interface Window {
    ethereum?: EthereumProvider;
  }
}

function compactAddress(address: string) {
  return `${address.slice(0, 6)}…${address.slice(-4)}`;
}

function messageForProviderError(error: unknown) {
  const providerError = error as ProviderError;

  if (providerError.code === 4001) {
    return "你已取消錢包操作，可在準備好後重新連接。";
  }

  if (providerError.code === 4902) {
    return "錢包尚未新增 BSC 測試網，請先在錢包中新增後重試。";
  }

  return providerError.message || "錢包連接失敗，請檢查錢包狀態後重試。";
}

export default function SubscriptionDemo() {
  const [account, setAccount] = useState("");
  const [amount, setAmount] = useState("");
  const [paymentToken, setPaymentToken] = useState<"USDT" | "BNB">("USDT");
  const [chainId, setChainId] = useState("");
  const [error, setError] = useState("");
  const [isConnecting, setIsConnecting] = useState(false);
  const [receipt, setReceipt] = useState<DemoReceipt | null>(null);

  const isCorrectNetwork = chainId.toLowerCase() === BSC_TESTNET_CHAIN_ID;
  const formattedAccount = useMemo(
    () => (account ? compactAddress(account) : "尚未連接"),
    [account],
  );

  useEffect(() => {
    const provider = window.ethereum;
    if (!provider) return;

    const handleAccountsChanged = (...args: unknown[]) => {
      const accounts = Array.isArray(args[0]) ? (args[0] as string[]) : [];
      setAccount(accounts[0] ?? "");
      setReceipt(null);
      setError(accounts.length ? "" : "錢包已斷開，請重新連接。");
    };

    const handleChainChanged = (...args: unknown[]) => {
      const nextChainId = typeof args[0] === "string" ? args[0] : "";
      setChainId(nextChainId);
      setReceipt(null);
      setError(
        nextChainId.toLowerCase() === BSC_TESTNET_CHAIN_ID
          ? ""
          : "目前網路不是 BSC 測試網，請切換後繼續。",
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
  }, []);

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
      setError("未偵測到瀏覽器錢包，請安裝支援 EIP-1193 的錢包後重試。");
      return;
    }

    setIsConnecting(true);
    try {
      const accounts = await provider.request({ method: "eth_requestAccounts" });
      const connectedAccount =
        Array.isArray(accounts) && typeof accounts[0] === "string" ? accounts[0] : "";
      if (!connectedAccount) {
        throw new Error("錢包未傳回可用帳戶。");
      }

      setAccount(connectedAccount);
      const currentChainId = await provider.request({ method: "eth_chainId" });
      if (typeof currentChainId !== "string") {
        throw new Error("無法讀取錢包網路。");
      }

      setChainId(currentChainId);
      if (currentChainId.toLowerCase() !== BSC_TESTNET_CHAIN_ID) {
        await switchToBscTestnet(provider);
      }
    } catch (providerError) {
      setError(messageForProviderError(providerError));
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
      setError(`請輸入大於 0 的 ${paymentToken} 認購金額。`);
      return;
    }

    if (!account) {
      setError("請先連接錢包，再提交模擬認購。");
      return;
    }

    if (!isCorrectNetwork) {
      const provider = window.ethereum;
      if (!provider) {
        setError("未偵測到瀏覽器錢包，無法切換至 BSC 測試網。");
        return;
      }

      try {
        await switchToBscTestnet(provider);
      } catch (providerError) {
        setError(messageForProviderError(providerError));
        return;
      }
    }

    setReceipt({
      amount: numericAmount.toLocaleString("en-US", {
        maximumFractionDigits: 6,
      }),
      createdAt: new Intl.DateTimeFormat("zh-Hant", {
        dateStyle: "medium",
        timeStyle: "short",
      }).format(new Date()),
      id: `NEAM-DEMO-${Date.now().toString(36).toUpperCase()}`,
      token: paymentToken,
      wallet: account,
    });
  }

  return (
    <section className="subscription" id="subscribe">
      <div className="shell subscription-grid">
        <div className="subscription-copy">
          <p className="statement-line">RWA SUBSCRIPTION DEMO</p>
          <h2>連接測試錢包，預演認購路徑。</h2>
          <p>
            使用 BSC 測試網錢包體驗 USDT 或 BNB 認購流程。目前版本僅驗證產品互動，不呼叫代幣授權、
            轉帳或認購合約。
          </p>

          <div className="subscription-flags" aria-label="演示環境">
            <span>BSC 測試網</span>
            <span>USDT</span>
            <span>BNB</span>
            <span>演示模式</span>
          </div>

          <dl className="subscription-steps">
            <div>
              <dt>01</dt>
              <dd>連接支援 EIP-1193 的瀏覽器錢包</dd>
            </div>
            <div>
              <dt>02</dt>
              <dd>確認並切換至 BSC 測試網</dd>
            </div>
            <div>
              <dt>03</dt>
              <dd>選擇 USDT 或 BNB，輸入金額並產生本機模擬結果</dd>
            </div>
          </dl>
        </div>

        <div className="subscription-console">
          <div className="console-status">
            <div>
              <span>錢包</span>
              <strong title={account || undefined}>{formattedAccount}</strong>
            </div>
            <div>
              <span>網路</span>
              <strong className={isCorrectNetwork ? "status-ready" : undefined}>
                {isCorrectNetwork ? "BSC 測試網" : chainId ? "需要切換" : "等待連接"}
              </strong>
            </div>
          </div>

          <button
            className="wallet-button"
            disabled={isConnecting}
            onClick={connectWallet}
            type="button"
          >
            {isConnecting ? "正在連接…" : account ? "重新連接錢包" : "連接錢包"}
            <span aria-hidden="true">↗</span>
          </button>

          <form className="subscription-form" onSubmit={handleSubmit}>
            <fieldset className="token-selector">
              <legend>選擇認購幣種</legend>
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
                    <small>{token === "USDT" ? "穩定幣" : "BNB Chain 原生資產"}</small>
                  </button>
                ))}
              </div>
            </fieldset>
            <label htmlFor="subscription-amount">模擬認購金額</label>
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
                placeholder={paymentToken === "USDT" ? "例如 1,000" : "例如 0.25"}
                step="any"
                type="number"
                value={amount}
              />
              <span>{paymentToken}</span>
            </div>
            <button className="demo-submit" type="submit">
              提交模擬認購
              <span aria-hidden="true">→</span>
            </button>
          </form>

          <div aria-live="polite" className="subscription-feedback">
            {error ? <p className="subscription-error">{error}</p> : null}
            {receipt ? (
              <div className="demo-receipt">
                <div>
                  <span>模擬提交成功</span>
                  <strong>{receipt.amount} {receipt.token}</strong>
                </div>
                <dl>
                  <div>
                    <dt>演示編號</dt>
                    <dd>{receipt.id}</dd>
                  </div>
                  <div>
                    <dt>錢包</dt>
                    <dd>{compactAddress(receipt.wallet)}</dd>
                  </div>
                  <div>
                    <dt>時間</dt>
                    <dd>{receipt.createdAt}</dd>
                  </div>
                </dl>
                <p>未產生鏈上交易、扣款或真實資產。</p>
              </div>
            ) : null}
          </div>

          <p className="demo-disclaimer">
            演示結果僅保存在目前頁面，重新整理後清空，不構成投資邀約或收益承諾。
          </p>
        </div>
      </div>
    </section>
  );
}
