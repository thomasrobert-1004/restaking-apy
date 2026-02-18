import { useState, useCallback, useEffect } from "react";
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
import { useToast } from "@/hooks/use-toast";

const BASE_APY = 16;
const AVS_BOOSTS: Record<string, number> = {
  eigenda: 2.1,
  eigencompute: 1.8,
  "ai-validation": 3.2,
  storage: 1.4,
};

const STORAGE_KEY = "restaking:positions";

type StoredPosition = {
  depositedEth: number;
  restakedUsd: number;
  pendingRewardsEth: number;
  selectedAvs: string[];
  lastUpdatedAt: number | null;
  claimedRewardsEth: number;
};

function calculateApy(selected: string[]) {
  return BASE_APY + selected.reduce((sum, id) => sum + (AVS_BOOSTS[id] || 0), 0);
}

function loadPositions(): Record<string, StoredPosition> {
  if (typeof window === "undefined") return {};
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function savePositions(positions: Record<string, StoredPosition>) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(positions));
}

function accrueRewards(position: StoredPosition, apy: number, now: number): StoredPosition {
  if (!position.lastUpdatedAt || position.depositedEth <= 0) {
    return { ...position, lastUpdatedAt: now };
  }
  const elapsedSeconds = (now - position.lastUpdatedAt) / 1000;
  if (elapsedSeconds <= 0) return { ...position, lastUpdatedAt: now };
  const ratePerSecond = (position.depositedEth * (apy / 100)) / (365 * 24 * 60 * 60);
  const accrued = ratePerSecond * elapsedSeconds;
  return {
    ...position,
    pendingRewardsEth: position.pendingRewardsEth + accrued,
    lastUpdatedAt: now,
  };
}

const Index = () => {
  const { address, isConnected } = useAccount();
  const { data: balanceData } = useBalance({
    address,
    chainId: baseSepolia.id,
    query: { enabled: !!address },
  });

  const walletConnected = Boolean(isConnected && address);
  const balance = balanceData ? Number(balanceData.formatted).toFixed(4) : "0.0000";

  const { toast } = useToast();
  const [selectedAVS, setSelectedAVS] = useState<string[]>(["eigenda", "ai-validation"]);
  const [position, setPosition] = useState<StoredPosition | null>(null);

  const apy = calculateApy(selectedAVS);

  useEffect(() => {
    if (!address) {
      setPosition(null);
      setSelectedAVS(["eigenda", "ai-validation"]);
      return;
    }
    const key = address.toLowerCase();
    const storedPositions = loadPositions();
    const stored = storedPositions[key];
    const initialSelected = stored?.selectedAvs ?? ["eigenda", "ai-validation"];
    const effectiveApy = calculateApy(initialSelected);
    const now = Date.now();
    const basePosition: StoredPosition =
      stored ??
      {
        depositedEth: 0,
        restakedUsd: 0,
        pendingRewardsEth: 0,
        selectedAvs: initialSelected,
        lastUpdatedAt: now,
        claimedRewardsEth: 0,
      };
    const updated = accrueRewards(basePosition, effectiveApy, now);
    storedPositions[key] = updated;
    savePositions(storedPositions);
    setSelectedAVS(initialSelected);
    setPosition(updated);
  }, [address]);

  const connectWallet = useCallback(() => {
    openWalletModal();
  }, []);

  const handleDeposit = useCallback(
    (amount: number) => {
      if (!address) return;
       const walletEth = balanceData ? Number(balanceData.formatted) : 0;
       if (amount > walletEth) {
         toast({
           title: "Insufficient balance",
           description: "You do not have enough ETH on Base Sepolia to deposit this amount.",
         });
         return;
       }
      const now = Date.now();
      const key = address.toLowerCase();
      setPosition(prev => {
        const storedPositions = loadPositions();
        const stored = prev ?? storedPositions[key];
        const base: StoredPosition =
          stored ??
          {
            depositedEth: 0,
            restakedUsd: 0,
            pendingRewardsEth: 0,
            selectedAvs: selectedAVS,
            lastUpdatedAt: now,
            claimedRewardsEth: 0,
          };
        const effectiveApy = calculateApy(base.selectedAvs);
        const accrued = accrueRewards(base, effectiveApy, now);
        const priceUsd = 2400;
        const depositedEth = accrued.depositedEth + amount;
        const restakedUsd = depositedEth * priceUsd;
        const next: StoredPosition = {
          ...accrued,
          depositedEth,
          restakedUsd,
          selectedAvs: base.selectedAvs,
        };
        storedPositions[key] = next;
        savePositions(storedPositions);
        return next;
      });
      toast({
        title: "Deposit added",
        description: `You restaked ${amount.toFixed(4)} ETH into the vault (demo).`,
      });
    },
    [address, selectedAVS, balanceData, toast],
  );

  const toggleAVS = useCallback(
    (id: string) => {
      setSelectedAVS(prev => {
        const exists = prev.includes(id);
        const nextSelected = exists ? prev.filter(a => a !== id) : [...prev, id];
        if (!nextSelected.length) {
          return prev;
        }
        if (address) {
          const key = address.toLowerCase();
          const now = Date.now();
          const effectiveApy = calculateApy(nextSelected);
          setPosition(prevPosition => {
            if (!prevPosition) return prevPosition;
            const storedPositions = loadPositions();
            const base = storedPositions[key] ?? prevPosition;
            const accrued = accrueRewards(base, effectiveApy, now);
            const updated: StoredPosition = {
              ...accrued,
              selectedAvs: nextSelected,
            };
            storedPositions[key] = updated;
            savePositions(storedPositions);
            return updated;
          });
        }
        return nextSelected;
      });
    },
    [address],
  );

  const handleClaimRewards = useCallback(() => {
    if (!address) return;
    const currentRewards = position ? position.pendingRewardsEth : 0;
    if (currentRewards <= 0) return;
    const key = address.toLowerCase();
    const now = Date.now();
    setPosition(prev => {
      if (!prev) return prev;
      const storedPositions = loadPositions();
      const base = storedPositions[key] ?? prev;
      const effectiveApy = calculateApy(base.selectedAvs);
      const accrued = accrueRewards(base, effectiveApy, now);
      const claimedAmount = accrued.pendingRewardsEth;
      const updated: StoredPosition = {
        ...accrued,
        pendingRewardsEth: 0,
        claimedRewardsEth: (accrued.claimedRewardsEth ?? 0) + claimedAmount,
      };
      storedPositions[key] = updated;
      savePositions(storedPositions);
      return updated;
    });
    if (currentRewards > 0) {
      toast({
        title: "Rewards claimed",
        description: `${currentRewards.toFixed(4)} ETH moved out of the vault (demo).`,
      });
    }
  }, [address, position, toast]);

  const handleWithdrawAll = useCallback(() => {
    if (!address) return;
    const key = address.toLowerCase();
    const now = Date.now();
    setPosition(prev => {
      if (!prev || prev.depositedEth <= 0) return prev;
      const storedPositions = loadPositions();
      const base = storedPositions[key] ?? prev;
      const effectiveApy = calculateApy(base.selectedAvs);
      const accrued = accrueRewards(base, effectiveApy, now);
      const updated: StoredPosition = {
        ...accrued,
        depositedEth: 0,
        restakedUsd: 0,
      };
      storedPositions[key] = updated;
      savePositions(storedPositions);
      return updated;
    });
    toast({
      title: "Restaked balance withdrawn",
      description: "Your principal has been withdrawn from the vault (demo).",
    });
  }, [address, toast]);

  const userRestakedK = position ? position.restakedUsd / 1000 : 0;
  const userRewards = position ? position.pendingRewardsEth : 0;
  const totalRestaked = walletConnected ? userRestakedK : 12.4;
  const pendingRewards = walletConnected ? userRewards : 0.0201;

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

          <ClaimRewards
            rewards={pendingRewards}
            walletConnected={walletConnected}
            onClaim={handleClaimRewards}
            onWithdraw={handleWithdrawAll}
            canWithdraw={walletConnected && !!position && position.depositedEth > 0}
          />
          <YieldCharts depositedEth={position?.depositedEth ?? 0} apy={apy} selectedAvs={selectedAVS} />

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
