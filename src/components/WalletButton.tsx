import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useWallet } from "@/contexts/WalletContext";
import { Wallet, LogOut, Copy, ExternalLink, AlertCircle, Download } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "sonner";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { WalletErrorCode, ERROR_RECOVERY_ACTIONS } from "@/lib/midnight-errors";
import { LACE_WALLET_URL } from "@/lib/midnight-config";

export default function WalletButton() {
  const { address, isConnected, isConnecting, network, error, connect, disconnect, clearError, recheckWallet } = useWallet();

  const copyAddress = () => {
    if (address) {
      navigator.clipboard.writeText(address);
      toast.success("Address copied to clipboard");
    }
  };

  const openExplorer = () => {
    if (address) {
      window.open(`${network.explorerUrl}/address/${address}`, "_blank");
    }
  };

  // Show error state with specific actions
  if (error && !isConnected) {
    const isWalletNotFound = 
      error.code === WalletErrorCode.NOT_INSTALLED ||
      error.code === WalletErrorCode.WALLET_NOT_DETECTED;

    return (
      <div className="space-y-2">
        <Alert variant="destructive" className="mb-2">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription className="text-xs">
            {error.message}
          </AlertDescription>
        </Alert>
        
        {isWalletNotFound ? (
          <div className="flex gap-2">
            <Button
              onClick={() => window.open(LACE_WALLET_URL, "_blank")}
              size="lg"
              className="flex-1"
            >
              <Download className="mr-2 w-5 h-5" />
              {ERROR_RECOVERY_ACTIONS[error.code]}
            </Button>
            <Button
              onClick={() => {
                clearError();
                recheckWallet();
              }}
              disabled={isConnecting}
              size="lg"
              variant="outline"
            >
              Recheck
            </Button>
          </div>
        ) : (
          <Button
            onClick={() => {
              clearError();
              connect();
            }}
            disabled={isConnecting}
            size="lg"
            className="group w-full"
          >
            <Wallet className="mr-2 w-5 h-5" />
            {ERROR_RECOVERY_ACTIONS[error.code] || "Try Again"}
          </Button>
        )}
      </div>
    );
  }

  if (!isConnected) {
    return (
      <Button
        onClick={connect}
        disabled={isConnecting}
        size="lg"
        className="group relative"
      >
        <Wallet className="mr-2 w-5 h-5" />
        {isConnecting ? (
          <>
            <span className="inline-block animate-pulse">Connecting</span>
            <span className="ml-1 inline-block animate-pulse">...</span>
          </>
        ) : (
          "Connect Wallet"
        )}
      </Button>
    );
  }

  const shortAddress = `${address?.slice(0, 8)}...${address?.slice(-6)}`;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="lg" className="font-mono group">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-success animate-pulse-glow" />
            <Wallet className="w-4 h-4" />
            <span className="hidden sm:inline">{shortAddress}</span>
            <span className="sm:hidden">{address?.slice(0, 6)}...</span>
          </div>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-72">
        <DropdownMenuLabel className="flex items-center justify-between">
          <span>Midnight Wallet</span>
          <Badge variant="outline" className="text-xs">
            {network.name.replace("Midnight ", "")}
          </Badge>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        
        <div className="px-2 py-1.5">
          <p className="text-xs text-muted-foreground mb-1">Address</p>
          <div className="flex items-center gap-2">
            <code className="flex-1 text-xs font-mono bg-muted px-2 py-1 rounded break-all">
              {address}
            </code>
          </div>
        </div>

        <DropdownMenuSeparator />
        
        <DropdownMenuItem onClick={copyAddress}>
          <Copy className="mr-2 w-4 h-4" />
          Copy Address
        </DropdownMenuItem>
        
        <DropdownMenuItem onClick={openExplorer}>
          <ExternalLink className="mr-2 w-4 h-4" />
          View on Explorer
        </DropdownMenuItem>
        
        <DropdownMenuSeparator />
        
        <DropdownMenuItem onClick={disconnect} className="text-destructive focus:text-destructive">
          <LogOut className="mr-2 w-4 h-4" />
          Disconnect
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
