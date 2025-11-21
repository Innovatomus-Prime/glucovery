import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from "react";
import { toast } from "sonner";
import { 
  DEFAULT_NETWORK, 
  WALLET_CONNECTION_TIMEOUT,
  WALLET_REDETECTION_INTERVAL,
  detectMidnightWallet,
  waitForWalletInjection,
  isMobileDevice,
  supportsWalletExtensions,
  getWalletProviderName,
} from "@/lib/midnight-config";
import { 
  MidnightWalletError, 
  WalletErrorCode, 
  ERROR_MESSAGES 
} from "@/lib/midnight-errors";
import { clearPromptDismissed } from "@/lib/wallet-prompt-storage";

interface WalletAccount {
  address: string;
  publicKey?: string;
}

interface WalletContextType {
  address: string | null;
  isConnected: boolean;
  isConnecting: boolean;
  network: typeof DEFAULT_NETWORK;
  error: MidnightWalletError | null;
  walletDetected: boolean;
  connect: () => Promise<void>;
  disconnect: () => void;
  clearError: () => void;
  recheckWallet: () => Promise<void>;
}

// Extend Window interface for Midnight wallet
declare global {
  interface Window {
    midnight?: {
      isConnected: () => boolean;
      connect: () => Promise<WalletAccount[]>;
      disconnect: () => Promise<void>;
      getAccounts: () => Promise<WalletAccount[]>;
      on: (event: string, handler: (...args: any[]) => void) => void;
      removeListener: (event: string, handler: (...args: any[]) => void) => void;
    };
  }
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export function WalletProvider({ children }: { children: ReactNode }) {
  const [address, setAddress] = useState<string | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState<MidnightWalletError | null>(null);
  const [network] = useState(DEFAULT_NETWORK);
  const [walletDetected, setWalletDetected] = useState(false);
  const [shouldRedetect, setShouldRedetect] = useState(false);

  // Check if Midnight wallet is installed
  const isWalletInstalled = useCallback(() => {
    return typeof window !== "undefined" && window.midnight !== undefined;
  }, []);

  // Periodic wallet detection when not found
  useEffect(() => {
    if (walletDetected || address) return;

    const interval = setInterval(() => {
      const detected = detectMidnightWallet();
      if (detected) {
        setWalletDetected(true);
        const providerName = getWalletProviderName();
        toast.success(`${providerName || "Wallet"} detected!`, {
          description: "You can now connect your wallet",
        });
      }
    }, WALLET_REDETECTION_INTERVAL);

    return () => clearInterval(interval);
  }, [walletDetected, address]);

  // Handle wallet events
  useEffect(() => {
    if (!isWalletInstalled()) return;

    const handleAccountsChanged = (accounts: WalletAccount[]) => {
      console.log("Accounts changed:", accounts);
      if (accounts.length === 0) {
        // User disconnected their wallet
        setAddress(null);
        localStorage.removeItem("midnight_wallet_address");
        toast.info("Wallet disconnected");
      } else {
        // Account switched
        const newAddress = accounts[0].address;
        setAddress(newAddress);
        localStorage.setItem("midnight_wallet_address", newAddress);
        toast.info("Account switched", {
          description: `${newAddress.slice(0, 6)}...${newAddress.slice(-4)}`,
        });
      }
    };

    const handleDisconnect = () => {
      console.log("Wallet disconnected");
      setAddress(null);
      localStorage.removeItem("midnight_wallet_address");
    };

    // Subscribe to wallet events
    window.midnight?.on("accountsChanged", handleAccountsChanged);
    window.midnight?.on("disconnect", handleDisconnect);

    return () => {
      window.midnight?.removeListener("accountsChanged", handleAccountsChanged);
      window.midnight?.removeListener("disconnect", handleDisconnect);
    };
  }, [isWalletInstalled]);

  // Check for existing connection on mount
  useEffect(() => {
    const checkConnection = async () => {
      const savedAddress = localStorage.getItem("midnight_wallet_address");
      
      if (savedAddress && isWalletInstalled()) {
        try {
          // Verify the saved address is still connected
          const accounts = await window.midnight!.getAccounts();
          if (accounts && accounts.length > 0) {
            setAddress(accounts[0].address);
          } else {
            // Clear stale data
            localStorage.removeItem("midnight_wallet_address");
          }
        } catch (err) {
          console.error("Error checking existing connection:", err);
          localStorage.removeItem("midnight_wallet_address");
        }
      }
    };

    checkConnection();
  }, [isWalletInstalled]);

  const recheckWallet = async () => {
    setIsConnecting(true);
    try {
      // Wait for wallet injection
      const detected = await waitForWalletInjection();
      setWalletDetected(detected);
      
      if (detected) {
        const providerName = getWalletProviderName();
        toast.success(`${providerName || "Wallet"} detected!`);
        // Automatically connect after detection
        await connect();
      } else {
        toast.error("Wallet not found", {
          description: "Please make sure Lace wallet is installed and enabled",
        });
      }
    } catch (err) {
      console.error("Wallet recheck error:", err);
    } finally {
      setIsConnecting(false);
    }
  };

  const connect = async () => {
    setIsConnecting(true);
    setError(null);

    try {
      // Pre-checks: Browser compatibility and mobile detection
      if (isMobileDevice()) {
        throw new MidnightWalletError(
          WalletErrorCode.MOBILE_NOT_SUPPORTED,
          ERROR_MESSAGES[WalletErrorCode.MOBILE_NOT_SUPPORTED]
        );
      }

      if (!supportsWalletExtensions()) {
        throw new MidnightWalletError(
          WalletErrorCode.INCOMPATIBLE_BROWSER,
          ERROR_MESSAGES[WalletErrorCode.INCOMPATIBLE_BROWSER]
        );
      }

      // Wait for wallet injection (wallets inject after page load)
      const walletInjected = await waitForWalletInjection();
      
      if (!walletInjected) {
        throw new MidnightWalletError(
          WalletErrorCode.WALLET_NOT_DETECTED,
          ERROR_MESSAGES[WalletErrorCode.WALLET_NOT_DETECTED]
        );
      }

      setWalletDetected(true);

      // Check if wallet is installed
      if (!isWalletInstalled()) {
        throw new MidnightWalletError(
          WalletErrorCode.NOT_INSTALLED,
          ERROR_MESSAGES[WalletErrorCode.NOT_INSTALLED]
        );
      }

      // Create connection timeout
      const timeoutPromise = new Promise<never>((_, reject) => {
        setTimeout(() => {
          reject(
            new MidnightWalletError(
              WalletErrorCode.CONNECTION_TIMEOUT,
              ERROR_MESSAGES[WalletErrorCode.CONNECTION_TIMEOUT]
            )
          );
        }, WALLET_CONNECTION_TIMEOUT);
      });

      // Attempt to connect
      const connectPromise = window.midnight!.connect();

      // Race between connection and timeout
      const accounts = await Promise.race([connectPromise, timeoutPromise]);

      if (!accounts || accounts.length === 0) {
        throw new MidnightWalletError(
          WalletErrorCode.INVALID_RESPONSE,
          ERROR_MESSAGES[WalletErrorCode.INVALID_RESPONSE]
        );
      }

      const walletAddress = accounts[0].address;
      setAddress(walletAddress);
      localStorage.setItem("midnight_wallet_address", walletAddress);

      // Clear dismissed prompt state on successful connection
      clearPromptDismissed();

      toast.success("Wallet connected!", {
        description: `Connected to ${network.name}`,
      });

      console.log("Connected to Midnight wallet:", {
        address: walletAddress,
        network: network.name,
        rpcUrl: network.rpcUrl,
      });
    } catch (err: any) {
      console.error("Wallet connection error:", err);

      let walletError: MidnightWalletError;

      if (err instanceof MidnightWalletError) {
        walletError = err;
      } else if (err?.code === 4001 || err?.message?.includes("rejected")) {
        // User rejected the connection
        walletError = new MidnightWalletError(
          WalletErrorCode.CONNECTION_REJECTED,
          ERROR_MESSAGES[WalletErrorCode.CONNECTION_REJECTED],
          err
        );
      } else if (err?.message?.includes("network") || err?.message?.includes("RPC")) {
        walletError = new MidnightWalletError(
          WalletErrorCode.NETWORK_ERROR,
          ERROR_MESSAGES[WalletErrorCode.NETWORK_ERROR],
          err
        );
      } else {
        walletError = new MidnightWalletError(
          WalletErrorCode.UNKNOWN_ERROR,
          ERROR_MESSAGES[WalletErrorCode.UNKNOWN_ERROR],
          err
        );
      }

      setError(walletError);
      toast.error("Connection failed", {
        description: walletError.message,
      });

      // ONLY in development: Allow mock wallet fallback
      const isDevelopment = import.meta.env.MODE === "development";
      const isWalletNotFound = 
        walletError.code === WalletErrorCode.NOT_INSTALLED ||
        walletError.code === WalletErrorCode.WALLET_NOT_DETECTED;

      if (isDevelopment && isWalletNotFound) {
        console.warn("⚠️ DEVELOPMENT MODE: Mock wallet available");
        
        const useMock = await new Promise<boolean>((resolve) => {
          toast.info("Development Mode", {
            description: "Wallet not found. Use mock wallet for testing?",
            action: {
              label: "Use Mock Wallet",
              onClick: () => resolve(true),
            },
            cancel: {
              label: "Cancel",
              onClick: () => resolve(false),
            },
          });
          // Auto-cancel after 10 seconds in dev mode
          setTimeout(() => resolve(false), 10000);
        });

        if (useMock) {
          const mockAddress = `midnight1${Math.random().toString(36).substring(2, 15)}${Math.random().toString(36).substring(2, 15)}`;
          setAddress(mockAddress);
          localStorage.setItem("midnight_wallet_address", mockAddress);
          localStorage.setItem("midnight_wallet_mock", "true");
          setError(null);
          
          toast.success("Mock wallet connected!", {
            description: "⚠️ Development only - Install Lace for production",
          });
        }
      }
    } finally {
      setIsConnecting(false);
    }
  };

  const disconnect = useCallback(async () => {
    try {
      if (isWalletInstalled() && window.midnight) {
        await window.midnight.disconnect();
      }
    } catch (err) {
      console.error("Error disconnecting wallet:", err);
    } finally {
      setAddress(null);
      localStorage.removeItem("midnight_wallet_address");
      setError(null);
      toast.info("Wallet disconnected");
    }
  }, [isWalletInstalled]);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  // Check wallet detection on mount
  useEffect(() => {
    const detected = detectMidnightWallet();
    setWalletDetected(detected);
  }, []);

  return (
    <WalletContext.Provider
      value={{
        address,
        isConnected: !!address,
        isConnecting,
        network,
        error,
        walletDetected,
        connect,
        disconnect,
        clearError,
        recheckWallet,
      }}
    >
      {children}
    </WalletContext.Provider>
  );
}

export function useWallet() {
  const context = useContext(WalletContext);
  if (context === undefined) {
    throw new Error("useWallet must be used within a WalletProvider");
  }
  return context;
}
