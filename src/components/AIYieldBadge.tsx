import { motion } from "framer-motion";
import { Brain, ShieldCheck } from "lucide-react";

interface AIYieldBadgeProps {
  apy: number;
}

const AIYieldBadge = ({ apy }: AIYieldBadgeProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.55 }}
    className="glass-card p-5"
  >
    <div className="mb-3 flex items-center gap-2">
      <Brain size={16} className="text-neon-pink" />
      <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
        AI Yield Prediction
      </h3>
    </div>

    <div className="flex flex-col gap-3">
      <div className="flex items-baseline gap-2">
        <span className="text-3xl font-bold gradient-text font-mono">{apy.toFixed(1)}%</span>
        <span className="text-sm text-muted-foreground">Projected APY</span>
      </div>

      <div className="flex flex-wrap gap-2">
        <span className="inline-flex items-center gap-1 rounded-full bg-neon-pink/10 border border-neon-pink/20 px-2.5 py-0.5 text-[11px] font-medium text-neon-pink">
          <Brain size={10} /> Llama 3.1 Optimized
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 border border-primary/20 px-2.5 py-0.5 text-[11px] font-medium text-primary">
          <ShieldCheck size={10} /> 94.7% Confidence
        </span>
      </div>

      <p className="text-xs text-muted-foreground leading-relaxed">
        Multi-factor analysis across {4} AVS protocols using on-chain data, validator performance metrics, and market volatility signals.
      </p>
    </div>
  </motion.div>
);

export default AIYieldBadge;
