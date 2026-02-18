import { motion } from "framer-motion";
import { Github, Download, ExternalLink, Code2, FileCode, Terminal, BookOpen } from "lucide-react";

const GITHUB_REPO = "https://github.com/thomasrobert-1004/restaking-apy";

const GitHubSection = () => (
  <motion.section
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.7 }}
    className="glass-card-elevated p-6 md:p-8"
  >
    <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-3">
          <Github size={20} className="text-foreground" />
          <h3 className="text-lg font-bold text-foreground">Download Full Source Code</h3>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed mb-4 max-w-xl">
          Get the complete production-ready codebase including smart contracts, frontend components, deployment scripts,
          and full documentation. Clone, customize, and deploy your own restaking dApp in under 30 minutes.
        </p>

        <div className="flex flex-wrap gap-2 mb-5">
          <a
            href={GITHUB_REPO}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-neon flex items-center gap-2 !px-5 !py-2.5 text-sm"
          >
            <Github size={15} /> View on GitHub <ExternalLink size={12} />
          </a>
          <a
            href={`${GITHUB_REPO}/archive/refs/heads/main.zip`}
            className="btn-neon-outline flex items-center gap-2 !px-5 !py-2.5 text-sm"
          >
            <Download size={15} /> Download ZIP
          </a>
        </div>

        <div className="rounded-xl bg-muted/60 border border-border p-3 font-mono text-xs text-muted-foreground">
          <p className="mb-1 text-foreground font-semibold">Quick Start:</p>
          <p>$ git clone {GITHUB_REPO}.git</p>
          <p>$ cd restaking-hub-dapp</p>
          <p>$ npm install && npm run dev</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 md:w-64 shrink-0">
        {[
          { icon: Code2, label: "React + TypeScript", desc: "Modern frontend stack" },
          { icon: FileCode, label: "Smart Contracts", desc: "Solidity + Hardhat" },
          { icon: Terminal, label: "Deploy Scripts", desc: "One-command setup" },
          { icon: BookOpen, label: "Full Docs", desc: "README & guides" },
        ].map(({ icon: Icon, label, desc }) => (
          <div key={label} className="glass-card p-3 text-center">
            <Icon size={18} className="mx-auto mb-1.5 text-primary" />
            <p className="text-xs font-semibold text-foreground">{label}</p>
            <p className="text-[10px] text-muted-foreground">{desc}</p>
          </div>
        ))}
      </div>
    </div>
  </motion.section>
);

export default GitHubSection;
