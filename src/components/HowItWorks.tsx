import { motion } from "framer-motion";

const steps = [
  { step: "1", title: "Connect Wallet", desc: "Click \"Connect Wallet\" to link MetaMask or WalletConnect. The app auto-switches to Base Sepolia testnet and displays your native balance." },
  { step: "2", title: "Get Test ETH", desc: "Visit the Base Sepolia faucet to receive free test ETH. You'll need at least 0.01 ETH to make your first deposit into the vault." },
  { step: "3", title: "Deposit & Restake", desc: "Enter an ETH amount and click \"Deposit\". Sign the transaction in your wallet — your restaked balance updates instantly on-chain." },
  { step: "4", title: "Select AVS Services", desc: "Toggle EigenDA, EigenCompute, AI Validation, and Storage to customize your yield. Each AVS adds a unique boost to your APY." },
  { step: "5", title: "Earn & Compound", desc: "Watch your rewards accrue in real-time. The AI engine continuously optimizes allocations. Claim rewards or let them auto-compound." },
];

const HowItWorks = () => (
  <motion.section
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.85 }}
  >
    <div className="text-center mb-6">
      <h2 className="text-2xl font-bold text-foreground md:text-3xl">How It Works</h2>
      <p className="mt-2 text-sm text-muted-foreground max-w-lg mx-auto">
        From wallet connection to yield optimization in five simple steps. Every interaction is a real blockchain transaction on Base Sepolia.
      </p>
    </div>

    <div className="grid grid-cols-1 gap-4 md:grid-cols-5">
      {steps.map((s, i) => (
        <motion.div
          key={s.step}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 + i * 0.08 }}
          className="glass-card p-4 text-center"
        >
          <div className="mx-auto mb-2 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">
            {s.step}
          </div>
          <h4 className="text-sm font-bold text-foreground mb-1">{s.title}</h4>
          <p className="text-[11px] text-muted-foreground leading-relaxed">{s.desc}</p>
        </motion.div>
      ))}
    </div>
  </motion.section>
);

export default HowItWorks;
