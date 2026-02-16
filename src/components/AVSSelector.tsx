import { motion } from "framer-motion";

interface AVSSelectorProps {
  selected: string[];
  onToggle: (avs: string) => void;
  apy: number;
}

const avsList = [
  { id: "eigenda", label: "EigenDA", boost: 2.1, emoji: "📡" },
  { id: "eigencompute", label: "EigenCompute", boost: 1.8, emoji: "⚡" },
  { id: "ai-validation", label: "AI Validation", boost: 3.2, emoji: "🤖" },
  { id: "storage", label: "Storage", boost: 1.4, emoji: "💾" },
];

const AVSSelector = ({ selected, onToggle, apy }: AVSSelectorProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.5 }}
    className="glass-card p-5"
  >
    <div className="mb-4 flex items-center justify-between">
      <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
        AVS Selection
      </h3>
      <span className="rounded-full bg-primary/15 px-2.5 py-0.5 text-xs font-semibold text-primary">
        {apy.toFixed(1)}% APY
      </span>
    </div>

    <div className="grid grid-cols-2 gap-2">
      {avsList.map(avs => {
        const active = selected.includes(avs.id);
        return (
          <motion.button
            key={avs.id}
            onClick={() => onToggle(avs.id)}
            whileTap={{ scale: 0.96 }}
            className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-sm transition-all ${
              active
                ? "border-primary/60 bg-primary/10 text-foreground shadow-[0_0_12px_hsl(var(--neon-purple)/0.2)]"
                : "border-glass-border bg-muted/20 text-muted-foreground hover:border-primary/30"
            }`}
          >
            <span className="text-base">{avs.emoji}</span>
            <div>
              <p className="font-medium leading-tight">{avs.label}</p>
              <p className="text-[10px] text-muted-foreground">+{avs.boost}% boost</p>
            </div>
          </motion.button>
        );
      })}
    </div>
  </motion.div>
);

export default AVSSelector;
