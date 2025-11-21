import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Wallet, Download, CheckCircle, ExternalLink, RefreshCw, X } from "lucide-react";
import { LACE_WALLET_URL } from "@/lib/midnight-config";
import { useState } from "react";

interface WalletInstallModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onRecheck?: () => void;
  isRechecking?: boolean;
  onDismiss?: () => void;
}

export default function WalletInstallModal({
  open,
  onOpenChange,
  onRecheck,
  isRechecking,
  onDismiss,
}: WalletInstallModalProps) {
  const [isHovered, setIsHovered] = useState(false);

  const installSteps = [
    {
      number: 1,
      title: "Install Lace Wallet",
      description: "Add the Lace extension to your browser from the Chrome Web Store",
      icon: Download,
    },
    {
      number: 2,
      title: "Create or Import Wallet",
      description: "Set up your Midnight wallet following the on-screen instructions",
      icon: Wallet,
    },
    {
      number: 3,
      title: "Return & Connect",
      description: "Come back to Glucovery and connect your wallet to get started",
      icon: CheckCircle,
    },
  ];

  const handleDismiss = () => {
    onDismiss?.();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent 
        className="max-w-4xl max-h-[90vh] overflow-y-auto"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <DialogHeader>
          <div className="flex items-center justify-center mb-4">
            <div
              className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 transition-transform duration-300"
              style={{ transform: isHovered ? "scale(1.1)" : "scale(1)" }}
            >
              <Wallet className="w-8 h-8 text-primary" />
            </div>
          </div>
          <DialogTitle className="text-center text-3xl bg-gradient-to-r from-primary via-primary-glow to-accent bg-clip-text text-transparent">
            Midnight Wallet Required
          </DialogTitle>
          <DialogDescription className="text-center text-base max-w-2xl mx-auto pt-2">
            Welcome to Glucovery! To get started, you'll need a Midnight-compatible wallet.{" "}
            <span className="block mt-2">
              <strong className="text-foreground">Lace</strong> is a secure, open-source wallet that keeps your keys
              private.
            </span>
          </DialogDescription>
        </DialogHeader>

        {/* Installation Steps */}
        <div className="grid md:grid-cols-3 gap-6 my-6">
          {installSteps.map((step) => (
            <div
              key={step.number}
              className="relative p-6 rounded-lg border border-border/50 bg-card hover:border-primary/50 transition-all duration-300 hover:shadow-lg"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <step.icon className="w-6 h-6 text-primary" />
                </div>
                <div className="absolute top-4 left-4 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                  {step.number}
                </div>
                <h3 className="font-semibold mb-2 text-foreground">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <DialogFooter className="flex-col sm:flex-row gap-3">
          <Button
            size="lg"
            onClick={() => window.open(LACE_WALLET_URL, "_blank")}
            className="w-full sm:w-auto group"
          >
            <Download className="mr-2 w-5 h-5 group-hover:animate-bounce" />
            Install Lace Wallet
            <ExternalLink className="ml-2 w-4 h-4" />
          </Button>

          {onRecheck && (
            <Button
              size="lg"
              variant="outline"
              onClick={onRecheck}
              disabled={isRechecking}
              className="w-full sm:w-auto"
            >
              {isRechecking ? (
                <>
                  <RefreshCw className="mr-2 w-5 h-5 animate-spin" />
                  Checking...
                </>
              ) : (
                <>
                  <CheckCircle className="mr-2 w-5 h-5" />
                  I Already Have Lace
                </>
              )}
            </Button>
          )}

          {onDismiss && (
            <Button
              size="lg"
              variant="ghost"
              onClick={handleDismiss}
              className="w-full sm:w-auto text-muted-foreground hover:text-foreground"
            >
              <X className="mr-2 w-4 h-4" />
              I'll set this up later
            </Button>
          )}
        </DialogFooter>

        {/* Learn More Link */}
        <div className="text-center pt-4 border-t border-border/50">
          <a
            href="https://docs.midnight.network/develop/how-to/lace-wallet"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-primary hover:text-primary-glow transition-colors inline-flex items-center gap-2"
          >
            Learn more about Lace Wallet
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        {/* FAQ Section */}
        <div className="pt-6 border-t border-border/50">
          <div className="grid md:grid-cols-2 gap-6 text-sm">
            <div>
              <h4 className="font-semibold mb-2 text-foreground">What is Lace?</h4>
              <p className="text-muted-foreground">
                Lace is a secure, open-source wallet built for the Midnight blockchain. It keeps your private keys
                safe and lets you manage your digital assets.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2 text-foreground">Is it safe?</h4>
              <p className="text-muted-foreground">
                Yes! Lace is developed by IOG (Input Output Global) and is fully open-source. Your keys never leave
                your device and you maintain full control.
              </p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
