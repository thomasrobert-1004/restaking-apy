import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { TrendingUp, Layers, Gift } from "lucide-react";

interface MetricCardsProps {
  apy: number;
  totalRestaked: number;
  pendingRewards: number;
}

const AnimatedNumber = ({ value, decimals = 1, prefix = "", suffix = "" }: { value: number; decimals?: number; prefix?: string; suffix?: string }) => {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const duration = 800;
    const start = display;
    const startTime = Date.now();

    const tick = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(start + (value - start) * eased);
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [value]);

  return (
    <span className="font-mono font-semibold">
      {prefix}{display.toFixed(decimals)}{suffix}
    </span>
  );
};

const cards = [
  { key: "apy", label: "Current APY", icon: TrendingUp, change: "+2.3%", color: "text-primary" },
  { key: "restaked", label: "Total Restaked", icon: Layers, change: "+$1.2k", color: "text-neon-pink" },
  { key: "rewards", label: "Pending Rewards", icon: Gift, change: "+0.0012 ETH", color: "text-neon-blue" },
] as const;

const MetricCards = ({ apy, totalRestaked, pendingRewards }: MetricCardsProps) => {
  const values: Record<string, { value: number; decimals: number; prefix: string; suffix: string }> = {
    apy: { value: apy, decimals: 1, prefix: "", suffix: "%" },
    restaked: { value: totalRestaked, decimals: 1, prefix: "$", suffix: "k" },
    rewards: { value: pendingRewards, decimals: 4, prefix: "", suffix: " ETH" },
  };

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {cards.map((card, i) => {
        const v = values[card.key];
        const Icon = card.icon;
        return (
          <motion.div
            key={card.key}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.12, duration: 0.5 }}
            className="glass-card neon-glow p-5"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs uppercase tracking-wider text-muted-foreground">{card.label}</p>
                <p className={`mt-1 text-3xl font-bold ${card.color}`}>
                  <AnimatedNumber {...v} />
                </p>
              </div>
              <div className="rounded-lg bg-primary/10 p-2">
                <Icon size={18} className={card.color} />
              </div>
            </div>
            <div className="mt-3 flex items-center gap-1 text-xs">
              <TrendingUp size={12} style={{ color: "hsl(140, 70%, 55%)" }} />
              <span style={{ color: "hsl(140, 70%, 55%)" }}>{card.change}</span>
              <span className="text-muted-foreground">past 24h</span>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

export default MetricCards;
