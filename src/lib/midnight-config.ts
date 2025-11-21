/**
 * Midnight Network Configuration
 * Devnet RPC endpoints and chain configuration
 */

export const MIDNIGHT_NETWORKS = {
  DEVNET: {
    name: "Midnight Devnet",
    chainId: "midnight-devnet",
    rpcUrl: "https://rpc.ankr.com/midnight", // Ankr public RPC endpoint
    explorerUrl: "https://explorer.midnight.network",
  },
  TESTNET: {
    name: "Midnight Testnet",
    chainId: "midnight-testnet",
    rpcUrl: "https://rpc.ankr.com/midnight_testnet",
    explorerUrl: "https://testnet.explorer.midnight.network",
  },
} as const;

export const DEFAULT_NETWORK = MIDNIGHT_NETWORKS.DEVNET;

export const WALLET_CONNECTION_TIMEOUT = 30000; // 30 seconds
export const WALLET_RECONNECT_INTERVAL = 5000; // 5 seconds
export const WALLET_INJECTION_TIMEOUT = 3000; // 3 seconds to wait for wallet injection
export const WALLET_REDETECTION_INTERVAL = 2000; // 2 seconds for periodic re-detection

/**
 * Wallet Detection Utilities
 */

export const LACE_WALLET_URL = "https://chromewebstore.google.com/detail/lace/gafhhkghbfjjkeiendhlofajokpaflmk";

/**
 * Check if browser supports wallet extensions
 */
export function supportsWalletExtensions(): boolean {
  const userAgent = navigator.userAgent.toLowerCase();
  const isChrome = userAgent.includes("chrome") && !userAgent.includes("edg");
  const isEdge = userAgent.includes("edg");
  const isBrave = (navigator as any).brave !== undefined;
  
  return isChrome || isEdge || isBrave;
}

/**
 * Check if running on mobile device
 */
export function isMobileDevice(): boolean {
  return /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(
    navigator.userAgent.toLowerCase()
  );
}

/**
 * Detect Midnight wallet provider in window object
 */
export function detectMidnightWallet(): boolean {
  // Primary detection: window.midnight
  if (typeof window !== "undefined" && window.midnight) {
    return true;
  }
  
  // Lace-specific detection: window.cardano.midnight
  if (typeof window !== "undefined" && (window as any).cardano?.midnight) {
    return true;
  }
  
  // Backup: Check for Lace wallet
  if (typeof window !== "undefined" && (window as any).cardano?.lace) {
    return true;
  }
  
  return false;
}

/**
 * Wait for wallet injection (wallets inject after page load)
 */
export async function waitForWalletInjection(
  timeout: number = WALLET_INJECTION_TIMEOUT
): Promise<boolean> {
  const startTime = Date.now();
  
  return new Promise((resolve) => {
    const checkInterval = setInterval(() => {
      if (detectMidnightWallet()) {
        clearInterval(checkInterval);
        resolve(true);
      } else if (Date.now() - startTime > timeout) {
        clearInterval(checkInterval);
        resolve(false);
      }
    }, 100);
  });
}

/**
 * Get wallet provider name
 */
export function getWalletProviderName(): string | null {
  if (typeof window === "undefined") return null;
  
  if (window.midnight) return "Midnight Wallet";
  if ((window as any).cardano?.midnight) return "Lace";
  if ((window as any).cardano?.lace) return "Lace";
  
  return null;
}
