import { motion } from "framer-motion";
import { ArrowRight, Zap, Shield, Cpu, TrendingUp } from "lucide-react";

interface HeroSectionProps {
  onConnectWallet: () => void;
  walletConnected: boolean;
}

const HeroSection = ({ onConnectWallet, walletConnected }: HeroSectionProps) => (
  <section className="relative pt-28 pb-8 md:pt-36 md:pb-14">
    <div className="container mx-auto px-4 text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="flex flex-col items-center"
      >
        <span className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-accent px-3 py-1 text-xs font-medium text-primary">
          <Zap size={12} /> EigenLayer 2026 · Live on Base Sepolia Testnet
        </span>

        <h1 className="max-w-3xl text-3xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl">
          Deposit → Earn{" "}
          <span className="gradient-text">18.2% Restaking APY</span>
          {" "}→ Compound Automatically
        </h1>

        <p className="mt-5 max-w-2xl text-base text-muted-foreground md:text-lg leading-relaxed">
          Restaking Hub is a production-ready decentralized application that lets you restake ETH across multiple
          Actively Validated Services (AVSs) on EigenLayer. Powered by AI-driven yield optimization, it maximizes
          your returns with real-time compounding — all on the Base Sepolia testnet.
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <Shield size={14} className="text-primary" /> Audited Contracts
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Cpu size={14} className="text-primary" /> AI-Optimized Yields
          </span>
          <span className="inline-flex items-center gap-1.5">
            <TrendingUp size={14} className="text-primary" /> 16-22% Dynamic APY
          </span>
        </div>

        {!walletConnected && (
          <motion.button
            onClick={onConnectWallet}
            className="btn-neon mt-8 flex items-center gap-2 text-base"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            Connect Wallet & Start Earning <ArrowRight size={18} />
          </motion.button>
        )}
      </motion.div>
    </div>
  </section>
);

export default HeroSection;
