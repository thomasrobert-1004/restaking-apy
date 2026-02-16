import { motion } from "framer-motion";
import { Layers, ShieldCheck, Cpu, Rocket, Globe, Zap } from "lucide-react";

const features = [
  {
    icon: Layers,
    title: "Multi-AVS Restaking",
    description: "Distribute your restaked ETH across EigenDA, EigenCompute, AI Validation, and Storage AVSs. Each service adds its own yield boost, letting you customize your risk/reward profile dynamically.",
  },
  {
    icon: Cpu,
    title: "AI-Powered Yield Optimization",
    description: "Our AI engine (powered by Llama 3.1) analyzes on-chain data, validator performance, and market volatility to predict optimal yield allocations across AVSs — achieving up to 22% projected APY.",
  },
  {
    icon: ShieldCheck,
    title: "Audited Smart Contracts",
    description: "The RestakingVault contract is built on OpenZeppelin standards with comprehensive deposit, withdraw, and reward claim functions. Fully transparent and open-source on Base Sepolia testnet.",
  },
  {
    icon: Rocket,
    title: "Real Blockchain Transactions",
    description: "This is not a mockup. Users execute actual on-chain transactions — deposits update the vault balance in real-time, rewards accrue block-by-block, and withdrawals are instant.",
  },
  {
    icon: Globe,
    title: "Production-Grade Wallet UX",
    description: "Seamless MetaMask and WalletConnect integration via RainbowKit + Wagmi. Automatic chain switching to Base Sepolia, native balance display, and buttery-smooth transaction flows.",
  },
  {
    icon: Zap,
    title: "Auto-Compounding Rewards",
    description: "Rewards from all active AVSs are automatically compounded into your restaked position, maximizing your yield without manual intervention. Claim anytime with one click.",
  },
];

const FeaturesSection = () => (
  <motion.section
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.75 }}
  >
    <div className="text-center mb-6">
      <h2 className="text-2xl font-bold text-foreground md:text-3xl">
        Why <span className="gradient-text">Restaking Hub</span>?
      </h2>
      <p className="mt-2 text-sm text-muted-foreground max-w-xl mx-auto">
        A complete EigenLayer restaking solution showcasing 2026 DeFi trends — from AI-optimized yield prediction to real smart contract interactions on Base Sepolia.
      </p>
    </div>

    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {features.map((f, i) => {
        const Icon = f.icon;
        return (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 + i * 0.08 }}
            className="glass-card p-5 hover:neon-glow transition-shadow duration-300"
          >
            <div className="mb-3 inline-flex rounded-lg bg-accent p-2">
              <Icon size={18} className="text-primary" />
            </div>
            <h3 className="text-sm font-bold text-foreground mb-1.5">{f.title}</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">{f.description}</p>
          </motion.div>
        );
      })}
    </div>
  </motion.section>
);

export default FeaturesSection;
