import { motion } from "framer-motion";
import { Gift, Loader2, CheckCircle2 } from "lucide-react";
import { useState } from "react";

interface ClaimRewardsProps {
  rewards: number;
  walletConnected: boolean;
}

const ClaimRewards = ({ rewards, walletConnected }: ClaimRewardsProps) => {
  const [claiming, setClaiming] = useState(false);
  const [claimed, setClaimed] = useState(false);

  const handleClaim = async () => {
    if (!walletConnected || rewards <= 0) return;
    setClaiming(true);
    await new Promise(r => setTimeout(r, 2000));
    setClaiming(false);
    setClaimed(true);
    setTimeout(() => setClaimed(false), 3000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.65 }}
      className="glass-card p-5"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-wider text-muted-foreground">Claimable Rewards</p>
          <p className="mt-1 font-mono text-2xl font-bold text-foreground">{rewards.toFixed(4)} <span className="text-sm text-muted-foreground">ETH</span></p>
        </div>
        <motion.button
          onClick={handleClaim}
          disabled={!walletConnected || rewards <= 0 || claiming}
          className="btn-neon flex items-center gap-2 !px-4 !py-2 text-sm disabled:opacity-40"
          whileTap={{ scale: 0.97 }}
        >
          {claiming ? (
            <><Loader2 size={14} className="animate-spin" /> Claiming…</>
          ) : claimed ? (
            <><CheckCircle2 size={14} /> Claimed!</>
          ) : (
            <><Gift size={14} /> Claim Rewards</>
          )}
        </motion.button>
      </div>
    </motion.div>
  );
};

export default ClaimRewards;
