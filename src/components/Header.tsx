import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Wallet, Download, Menu, X, Github } from "lucide-react";

const GITHUB_REPO = "https://github.com/thomasrobert-1004/restaking-apy";

interface HeaderProps {
  walletConnected: boolean;
  onConnectWallet: () => void;
  balance: string;
}

const Header = ({ walletConnected, onConnectWallet, balance }: HeaderProps) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-card/80" style={{ backdropFilter: "blur(16px)" }}>
      <div className="container mx-auto flex items-center justify-between px-4 py-3 md:px-6">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent">
            <span className="text-lg font-bold text-primary">⧫</span>
          </div>
          <span className="text-lg font-bold tracking-tight text-foreground">
            Restaking<span className="gradient-text"> Hub</span>
          </span>
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={GITHUB_REPO}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-neon-outline flex items-center gap-2 !px-4 !py-2 text-sm"
          >
            <Github size={14} />
            GitHub Repo
          </a>
          <a
            href={`${GITHUB_REPO}/archive/refs/heads/main.zip`}
            className="btn-neon-outline flex items-center gap-2 !px-4 !py-2 text-sm"
          >
            <Download size={14} />
            Download ZIP
          </a>
          <motion.button
            onClick={onConnectWallet}
            className={`btn-neon flex items-center gap-2 !px-4 !py-2 text-sm ${walletConnected ? "animate-pulse-neon" : ""}`}
            whileTap={{ scale: 0.97 }}
          >
            <Wallet size={14} />
            {walletConnected ? `${balance} ⧫ Base Sepolia` : "Connect Wallet"}
          </motion.button>
        </div>

        <button className="md:hidden text-foreground" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="flex flex-col gap-3 overflow-hidden border-t border-border px-4 pb-4 md:hidden"
          >
            <a href={GITHUB_REPO} target="_blank" rel="noopener noreferrer" className="btn-neon-outline flex items-center justify-center gap-2 text-sm">
              <Github size={14} /> GitHub Repo
            </a>
            <a href={`${GITHUB_REPO}/archive/refs/heads/main.zip`} className="btn-neon-outline flex items-center justify-center gap-2 text-sm">
              <Download size={14} /> Download ZIP
            </a>
            <button onClick={() => { onConnectWallet(); setMobileOpen(false); }} className="btn-neon flex items-center justify-center gap-2 text-sm">
              <Wallet size={14} />
              {walletConnected ? `${balance} ⧫` : "Connect Wallet"}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
