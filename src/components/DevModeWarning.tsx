import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { useWallet } from "@/contexts/WalletContext";

export default function DevModeWarning() {
  const { isConnected, address } = useWallet();
  const [isDismissed, setIsDismissed] = useState(false);
  const [isMockWallet, setIsMockWallet] = useState(false);

  useEffect(() => {
    // Check if using mock wallet
    const mockFlag = localStorage.getItem("midnight_wallet_mock");
    setIsMockWallet(!!mockFlag && mockFlag === "true");
    
    // Check if user dismissed the warning
    const dismissed = localStorage.getItem("dev_warning_dismissed");
    setIsDismissed(!!dismissed);
  }, [address]);

  const handleDismiss = () => {
    setIsDismissed(true);
    localStorage.setItem("dev_warning_dismissed", "true");
  };

  // Only show in development mode with mock wallet
  const isDevelopment = import.meta.env.MODE === "development";
  if (!isDevelopment || !isConnected || !isMockWallet || isDismissed) {
    return null;
  }

  return (
    <Alert className="fixed top-0 left-0 right-0 z-50 rounded-none border-x-0 border-t-0 bg-amber-500/10 border-amber-500/50">
      <AlertCircle className="h-4 w-4 text-amber-500" />
      <AlertDescription className="flex items-center justify-between gap-4">
        <span className="text-sm text-amber-500">
          ⚠️ <strong>Development Mode:</strong> Using mock wallet. Install Lace for real transactions.
        </span>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleDismiss}
          className="h-6 w-6 p-0 hover:bg-amber-500/20"
        >
          <X className="h-4 w-4" />
        </Button>
      </AlertDescription>
    </Alert>
  );
}
