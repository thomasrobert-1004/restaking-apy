import { motion } from "framer-motion";
import { Gift, Loader2, CheckCircle2 } from "lucide-react";
import { useState } from "react";

interface ClaimRewardsProps {
  rewards: number;
  walletConnected: boolean;
  onClaim: () => void;
  onWithdraw: () => void;
  canWithdraw: boolean;
}

const ClaimRewards = ({ rewards, walletConnected, onClaim, onWithdraw, canWithdraw }: ClaimRewardsProps) => {
  const [claiming, setClaiming] = useState(false);
  const [claimed, setClaimed] = useState(false);

  const handleClaim = async () => {
    if (!walletConnected || rewards <= 0) return;
    setClaiming(true);
    await new Promise(r => setTimeout(r, 2000));
    setClaiming(false);
    setClaimed(true);
    onClaim();
    setTimeout(() => setClaimed(false), 3000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.65 }}
      className="glass-card p-5"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-wider text-muted-foreground">Claimable Rewards</p>
          <p className="mt-1 font-mono text-2xl font-bold text-foreground">
            {rewards.toFixed(4)} <span className="text-sm text-muted-foreground">ETH</span>
          </p>
        </div>
        <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
          <motion.button
            onClick={handleClaim}
            disabled={!walletConnected || rewards <= 0 || claiming}
            className="btn-neon flex items-center gap-2 !px-4 !py-2 text-sm disabled:opacity-40"
            whileTap={{ scale: 0.97 }}
          >
            {claiming ? (
              <>
                <Loader2 size={14} className="animate-spin" /> Claiming…
              </>
            ) : claimed ? (
              <>
                <CheckCircle2 size={14} /> Claimed!
              </>
            ) : (
              <>
                <Gift size={14} /> Claim Rewards
              </>
            )}
          </motion.button>
          <button
            onClick={onWithdraw}
            disabled={!walletConnected || !canWithdraw}
            className="rounded-lg border border-glass-border bg-muted/20 px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground disabled:opacity-40"
          >
            Withdraw Principal
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ClaimRewards;
