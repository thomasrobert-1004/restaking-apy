import { createAppKit } from "@reown/appkit";
import { WagmiAdapter } from "@reown/appkit-adapter-wagmi";
import { baseSepolia } from "@reown/appkit/networks";

const rawProjectId =
  (import.meta.env.VITE_REOWN_PROJECT_ID as string | undefined) ||
  (import.meta.env.VITE_WALLETCONNECT_PROJECT_ID as string | undefined);

const projectId = rawProjectId && rawProjectId !== "demo" ? rawProjectId : "b56e18d47c72ab683b10814fe9495694";

const networks = [baseSepolia];

export const wagmiAdapter = new WagmiAdapter({
  projectId,
  networks,
});

export const wagmiConfig = wagmiAdapter.wagmiConfig;

let appKitModal: ReturnType<typeof createAppKit> | null = null;

function getAppKitModal() {
  if (typeof window === "undefined") return null;
  if (!appKitModal) {
    const metadata = {
      name: "Restaking Hub",
      description: "EigenLayer restaking dApp on Base Sepolia",
      url: window.location.origin,
      icons: ["https://lovable.dev/opengraph-image-p98pqg.png"],
    };

    appKitModal = createAppKit({
      adapters: [wagmiAdapter],
      networks,
      metadata,
      projectId,
      features: {
        analytics: true,
      },
    });
  }
  return appKitModal;
}

export function openWalletModal() {
  const modal = getAppKitModal();
  if (!modal) return;
  modal.open({ view: "Connect", namespace: "eip155" });
}
