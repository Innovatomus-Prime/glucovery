import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Wallet, Download, CheckCircle, ExternalLink, RefreshCw } from "lucide-react";
import { LACE_WALLET_URL } from "@/lib/midnight-config";
import { useState } from "react";

interface WalletInstallPromptProps {
  onRecheck?: () => void;
  isRechecking?: boolean;
}

export default function WalletInstallPrompt({ onRecheck, isRechecking }: WalletInstallPromptProps) {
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

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-12">
      <Card 
        className="border-2 border-primary/30 bg-background/95 backdrop-blur-sm shadow-xl"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <CardContent className="p-8 md:p-12">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-6 transition-transform duration-300" 
                 style={{ transform: isHovered ? 'scale(1.1)' : 'scale(1)' }}>
              <Wallet className="w-10 h-10 text-primary" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-primary via-primary-glow to-accent bg-clip-text text-transparent">
              Midnight Wallet Required
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Welcome to Glucovery! To get started, you'll need a Midnight-compatible wallet. 
              <span className="block mt-2">
                <strong className="text-foreground">Lace</strong> is a secure, open-source wallet that keeps your keys private.
              </span>
            </p>
          </div>

          {/* Installation Steps */}
          <div className="grid md:grid-cols-3 gap-6 mb-10">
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
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              onClick={() => window.open(LACE_WALLET_URL, "_blank")}
              className="w-full sm:w-auto min-w-[200px] group"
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
                className="w-full sm:w-auto min-w-[200px]"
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
          </div>

          {/* Learn More Link */}
          <div className="mt-8 text-center">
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
          <div className="mt-10 pt-8 border-t border-border/50">
            <div className="grid md:grid-cols-2 gap-6 text-sm">
              <div>
                <h4 className="font-semibold mb-2 text-foreground">What is Lace?</h4>
                <p className="text-muted-foreground">
                  Lace is a secure, open-source wallet built for the Midnight blockchain. 
                  It keeps your private keys safe and lets you manage your digital assets.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2 text-foreground">Is it safe?</h4>
                <p className="text-muted-foreground">
                  Yes! Lace is developed by IOG (Input Output Global) and is fully open-source. 
                  Your keys never leave your device and you maintain full control.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
