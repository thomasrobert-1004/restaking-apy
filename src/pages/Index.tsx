import { useState, useCallback } from "react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import MetricCards from "@/components/MetricCards";
import DepositForm from "@/components/DepositForm";
import AVSSelector from "@/components/AVSSelector";
import AIYieldBadge from "@/components/AIYieldBadge";
import YieldCharts from "@/components/YieldCharts";
import ClaimRewards from "@/components/ClaimRewards";
import GitHubSection from "@/components/GitHubSection";
import FeaturesSection from "@/components/FeaturesSection";
import HowItWorks from "@/components/HowItWorks";
import TechStack from "@/components/TechStack";
import Footer from "@/components/Footer";
import { useAccount, useBalance } from "wagmi";
import { baseSepolia } from "wagmi/chains";
import { openWalletModal } from "@/lib/wagmi";

const BASE_APY = 16;

const AVS_BOOSTS: Record<string, number> = {
  eigenda: 2.1,
  eigencompute: 1.8,
  "ai-validation": 3.2,
  storage: 1.4,
};

const Index = () => {
  const { address, isConnected } = useAccount();
  const { data: balanceData } = useBalance({
    address,
    chainId: baseSepolia.id,
    query: { enabled: !!address },
  });

  const walletConnected = Boolean(isConnected);
  const balance = balanceData ? Number(balanceData.formatted).toFixed(4) : "0.0000";

  const [totalRestaked, setTotalRestaked] = useState(12.4);
  const [pendingRewards] = useState(0.0201);
  const [selectedAVS, setSelectedAVS] = useState(["eigenda", "ai-validation"]);

  const apy = BASE_APY + selectedAVS.reduce((sum, id) => sum + (AVS_BOOSTS[id] || 0), 0);

  const connectWallet = useCallback(() => {
    openWalletModal();
  }, []);
  const handleDeposit = useCallback((amount: number) => setTotalRestaked(prev => prev + amount * 2400), []);
  const toggleAVS = useCallback((id: string) => setSelectedAVS(prev => prev.includes(id) ? prev.filter(a => a !== id) : [...prev, id]), []);

  return (
    <div className="page-bg relative">
      <div className="relative z-10">
        <Header walletConnected={walletConnected} onConnectWallet={connectWallet} balance={balance} />
        <HeroSection onConnectWallet={connectWallet} walletConnected={walletConnected} />

        <main className="container mx-auto space-y-8 px-4 pb-16">
          {/* Dashboard */}
          <MetricCards apy={apy} totalRestaked={totalRestaked} pendingRewards={pendingRewards} />

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            <DepositForm walletConnected={walletConnected} onDeposit={handleDeposit} onConnectWallet={connectWallet} />
            <AVSSelector selected={selectedAVS} onToggle={toggleAVS} apy={apy} />
            <AIYieldBadge apy={apy} />
          </div>

          <ClaimRewards rewards={pendingRewards} walletConnected={walletConnected} />
          <YieldCharts />

          {/* Content sections */}
          <GitHubSection />
          <FeaturesSection />
          <HowItWorks />
          <TechStack />
        </main>

        <Footer />
      </div>
    </div>
  );
};

export default Index;
