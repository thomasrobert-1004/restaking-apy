import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Loader2, CheckCircle2 } from "lucide-react";

interface DepositFormProps {
  walletConnected: boolean;
  onDeposit: (amount: number) => void;
  onConnectWallet: () => void;
}

type TxState = "idle" | "confirming" | "pending" | "success";

const DepositForm = ({ walletConnected, onDeposit, onConnectWallet }: DepositFormProps) => {
  const [amount, setAmount] = useState("");
  const [txState, setTxState] = useState<TxState>("idle");

  const handleDeposit = async () => {
    if (!walletConnected) { onConnectWallet(); return; }
    const val = parseFloat(amount);
    if (!val || val <= 0) return;

    setTxState("confirming");
    await new Promise(r => setTimeout(r, 1200));
    setTxState("pending");
    await new Promise(r => setTimeout(r, 2000));
    onDeposit(val);
    setTxState("success");
    setTimeout(() => { setTxState("idle"); setAmount(""); }, 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="glass-card p-5"
    >
      <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
        Deposit ETH
      </h3>

      <div className="flex flex-col gap-3">
        <div className="relative">
          <input
            type="number"
            placeholder="0.00"
            value={amount}
            onChange={e => setAmount(e.target.value)}
            disabled={txState !== "idle"}
            className="w-full rounded-xl border border-glass-border bg-muted/50 px-4 py-3 pr-16 font-mono text-lg text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary disabled:opacity-50"
          />
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-medium text-muted-foreground">
            ETH
          </span>
        </div>

        <div className="flex gap-2">
          {[0.005, 0.01, 0.05].map(v => (
            <button
              key={v}
              onClick={() => setAmount(String(v))}
              className="flex-1 rounded-lg border border-glass-border bg-muted/30 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
            >
              {v} ETH
            </button>
          ))}
        </div>

        <motion.button
          onClick={handleDeposit}
          disabled={txState !== "idle" && txState !== "success"}
          className="btn-neon mt-1 flex items-center justify-center gap-2 disabled:opacity-50"
          whileTap={{ scale: 0.97 }}
        >
          <AnimatePresence mode="wait">
            {txState === "idle" && (
              <motion.span key="idle" className="flex items-center gap-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                {walletConnected ? "Deposit" : "Connect Wallet"} <ArrowUpRight size={16} />
              </motion.span>
            )}
            {txState === "confirming" && (
              <motion.span key="confirm" className="flex items-center gap-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <Loader2 size={16} className="animate-spin" /> Confirm in Wallet…
              </motion.span>
            )}
            {txState === "pending" && (
              <motion.span key="pending" className="flex items-center gap-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <Loader2 size={16} className="animate-spin" /> Processing Transaction…
              </motion.span>
            )}
            {txState === "success" && (
              <motion.span key="success" className="flex items-center gap-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <CheckCircle2 size={16} /> Deposit Successful!
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </motion.div>
  );
};

export default DepositForm;
