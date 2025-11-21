import { Button } from "@/components/ui/button";
import { Zap, X } from "lucide-react";
import { useState } from "react";

interface WalletRequiredBannerProps {
  onSetupWallet: () => void;
}

export default function WalletRequiredBanner({ onSetupWallet }: WalletRequiredBannerProps) {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="sticky top-[73px] z-40 border-b border-primary/30 bg-primary/10 backdrop-blur-sm animate-fade-in">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 flex-1">
          <Zap className="w-5 h-5 text-primary flex-shrink-0" />
          <p className="text-sm md:text-base text-foreground">
            <strong className="font-semibold">Install Lace wallet</strong> to earn $GLUCO rewards and unlock all
            features
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button size="sm" onClick={onSetupWallet} className="whitespace-nowrap">
            Setup Wallet
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => setIsVisible(false)}
            className="text-muted-foreground hover:text-foreground"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
