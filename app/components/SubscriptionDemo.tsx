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
    return "你已取消钱包操作，可在准备好后重新连接。";
  }

  if (providerError.code === 4902) {
    return "钱包尚未添加 BSC 测试网，请先在钱包中添加后重试。";
  }

  return providerError.message || "钱包连接失败，请检查钱包状态后重试。";
}

export default function SubscriptionDemo() {
  const [account, setAccount] = useState("");
  const [amount, setAmount] = useState("");
  const [chainId, setChainId] = useState("");
  const [error, setError] = useState("");
  const [isConnecting, setIsConnecting] = useState(false);
  const [receipt, setReceipt] = useState<DemoReceipt | null>(null);

  const isCorrectNetwork = chainId.toLowerCase() === BSC_TESTNET_CHAIN_ID;
  const formattedAccount = useMemo(
    () => (account ? compactAddress(account) : "尚未连接"),
    [account],
  );

  useEffect(() => {
    const provider = window.ethereum;
    if (!provider) return;

    const handleAccountsChanged = (...args: unknown[]) => {
      const accounts = Array.isArray(args[0]) ? (args[0] as string[]) : [];
      setAccount(accounts[0] ?? "");
      setReceipt(null);
      setError(accounts.length ? "" : "钱包已断开，请重新连接。");
    };

    const handleChainChanged = (...args: unknown[]) => {
      const nextChainId = typeof args[0] === "string" ? args[0] : "";
      setChainId(nextChainId);
      setReceipt(null);
      setError(
        nextChainId.toLowerCase() === BSC_TESTNET_CHAIN_ID
          ? ""
          : "当前网络不是 BSC 测试网，请切换后继续。",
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
      setError("未检测到浏览器钱包，请安装支持 EIP-1193 的钱包后重试。");
      return;
    }

    setIsConnecting(true);
    try {
      const accounts = await provider.request({ method: "eth_requestAccounts" });
      const connectedAccount =
        Array.isArray(accounts) && typeof accounts[0] === "string" ? accounts[0] : "";
      if (!connectedAccount) {
        throw new Error("钱包未返回可用账户。");
      }

      setAccount(connectedAccount);
      const currentChainId = await provider.request({ method: "eth_chainId" });
      if (typeof currentChainId !== "string") {
        throw new Error("无法读取钱包网络。");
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
      setError("请输入大于 0 的 USDT 认购金额。");
      return;
    }

    if (!account) {
      setError("请先连接钱包，再提交模拟认购。");
      return;
    }

    if (!isCorrectNetwork) {
      const provider = window.ethereum;
      if (!provider) {
        setError("未检测到浏览器钱包，无法切换至 BSC 测试网。");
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
      createdAt: new Intl.DateTimeFormat("zh-CN", {
        dateStyle: "medium",
        timeStyle: "short",
      }).format(new Date()),
      id: `NEAM-DEMO-${Date.now().toString(36).toUpperCase()}`,
      wallet: account,
    });
  }

  return (
    <section className="subscription" id="subscribe">
      <div className="shell subscription-grid">
        <div className="subscription-copy">
          <p className="statement-line">RWA SUBSCRIPTION DEMO</p>
          <h2>连接测试钱包，预演认购路径。</h2>
          <p>
            使用 BSC 测试网钱包体验 USDT 认购流程。当前版本仅验证产品交互，不调用代币授权、
            转账或认购合约。
          </p>

          <div className="subscription-flags" aria-label="演示环境">
            <span>BSC 测试网</span>
            <span>USDT</span>
            <span>演示模式</span>
          </div>

          <dl className="subscription-steps">
            <div>
              <dt>01</dt>
              <dd>连接支持 EIP-1193 的浏览器钱包</dd>
            </div>
            <div>
              <dt>02</dt>
              <dd>确认并切换至 BSC 测试网</dd>
            </div>
            <div>
              <dt>03</dt>
              <dd>输入金额并生成本地模拟结果</dd>
            </div>
          </dl>
        </div>

        <div className="subscription-console">
          <div className="console-status">
            <div>
              <span>钱包</span>
              <strong title={account || undefined}>{formattedAccount}</strong>
            </div>
            <div>
              <span>网络</span>
              <strong className={isCorrectNetwork ? "status-ready" : undefined}>
                {isCorrectNetwork ? "BSC 测试网" : chainId ? "需要切换" : "等待连接"}
              </strong>
            </div>
          </div>

          <button
            className="wallet-button"
            disabled={isConnecting}
            onClick={connectWallet}
            type="button"
          >
            {isConnecting ? "正在连接…" : account ? "重新连接钱包" : "连接钱包"}
            <span aria-hidden="true">↗</span>
          </button>

          <form className="subscription-form" onSubmit={handleSubmit}>
            <label htmlFor="subscription-amount">模拟认购金额</label>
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
                placeholder="例如 1,000"
                step="any"
                type="number"
                value={amount}
              />
              <span>USDT</span>
            </div>
            <button className="demo-submit" type="submit">
              提交模拟认购
              <span aria-hidden="true">→</span>
            </button>
          </form>

          <div aria-live="polite" className="subscription-feedback">
            {error ? <p className="subscription-error">{error}</p> : null}
            {receipt ? (
              <div className="demo-receipt">
                <div>
                  <span>模拟提交成功</span>
                  <strong>{receipt.amount} USDT</strong>
                </div>
                <dl>
                  <div>
                    <dt>演示编号</dt>
                    <dd>{receipt.id}</dd>
                  </div>
                  <div>
                    <dt>钱包</dt>
                    <dd>{compactAddress(receipt.wallet)}</dd>
                  </div>
                  <div>
                    <dt>时间</dt>
                    <dd>{receipt.createdAt}</dd>
                  </div>
                </dl>
                <p>未产生链上交易、扣款或真实资产。</p>
              </div>
            ) : null}
          </div>

          <p className="demo-disclaimer">
            演示结果仅保存在当前页面，刷新后清空，不构成投资邀约或收益承诺。
          </p>
        </div>
      </div>
    </section>
  );
}
