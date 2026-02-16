import { motion } from "framer-motion";

const TechStack = () => (
  <motion.section
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.95 }}
  >
    <div className="text-center mb-5">
      <h2 className="text-2xl font-bold text-foreground md:text-3xl">Tech Stack</h2>
      <p className="mt-2 text-sm text-muted-foreground max-w-lg mx-auto">
        Industry-standard tools chosen for reliability, developer experience, and production readiness.
      </p>
    </div>

    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {[
        { category: "Frontend", items: ["React 18", "TypeScript", "TailwindCSS", "Framer Motion"] },
        { category: "Web3", items: ["Wagmi v2", "RainbowKit", "Viem", "ethers.js"] },
        { category: "Contracts", items: ["Solidity", "Hardhat", "OpenZeppelin", "Base Sepolia"] },
        { category: "Tooling", items: ["Recharts", "shadcn/ui", "Vite", "Vercel"] },
      ].map(group => (
        <div key={group.category} className="glass-card p-4">
          <p className="text-xs font-bold text-primary mb-2 uppercase tracking-wider">{group.category}</p>
          <ul className="space-y-1">
            {group.items.map(item => (
              <li key={item} className="text-xs text-muted-foreground">{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </motion.section>
);

export default TechStack;
