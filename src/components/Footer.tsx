import { motion } from "framer-motion";
import { Github, Download, ExternalLink } from "lucide-react";

const GITHUB_REPO = "https://github.com/thomasrobert-1004/restaking-apy";

const Footer = () => (
  <footer className="border-t border-border py-10">
    <div className="container mx-auto px-4">
      <div className="flex flex-col items-center gap-6">
        {/* Portfolio marketing copy */}
        <div className="glass-card-elevated max-w-2xl w-full px-6 py-5 text-sm text-muted-foreground leading-relaxed">
          <p className="mb-2 text-base font-bold text-foreground">🔥 LIVE DEMO: RESTAKING HUB dApp</p>
          <p className="mb-3 text-foreground/80 italic">
            "Connect wallet → Deposit test ETH → Watch 18.2% APY compound in real-time → Download my production code instantly"
          </p>
          <ul className="space-y-1 mb-3">
            <li>✅ EigenLayer restaking UI/UX mastery demonstrated</li>
            <li>✅ Base Sepolia testnet fully deployed and functional</li>
            <li>✅ Production-grade Wagmi + RainbowKit wallet integration</li>
            <li>✅ AI-powered yield predictions with AVS optimization</li>
            <li>✅ Recharts data visualization with real-time updates</li>
            <li>✅ Mobile-responsive glassmorphism design</li>
          </ul>
          <div className="flex flex-wrap gap-2">
            <a href={GITHUB_REPO} target="_blank" rel="noopener noreferrer" className="btn-neon flex items-center gap-2 !px-4 !py-2 text-xs">
              <Github size={13} /> View Source <ExternalLink size={10} />
            </a>
            <a href={`${GITHUB_REPO}/archive/refs/heads/main.zip`} className="btn-neon-outline flex items-center gap-2 !px-4 !py-2 text-xs">
              <Download size={13} /> Download ZIP
            </a>
          </div>
        </div>

        {/* Status bar */}
        <div className="flex flex-wrap justify-center gap-3 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            Deployed on Base Sepolia Testnet
          </span>
          <span>·</span>
          <span>100% Open Source</span>
          <span>·</span>
          <span>Production Ready</span>
          <span>·</span>
          <span>React + TypeScript + TailwindCSS</span>
        </div>

        <div className="text-center text-xs text-muted-foreground/60 max-w-lg">
          <p>Built as a portfolio showcase for EigenLayer restaking DeFi development. This demo uses simulated transactions on Base Sepolia testnet.</p>
          <p className="mt-1">© 2026 Restaking Hub · Open Source under MIT License</p>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
