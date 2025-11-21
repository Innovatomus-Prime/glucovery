import { useNavigate } from "react-router-dom";
import { useWallet } from "@/contexts/WalletContext";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import WalletButton from "@/components/WalletButton";
import NetworkStatus from "@/components/NetworkStatus";
import WalletInstallModal from "@/components/WalletInstallModal";
import WalletRequiredBanner from "@/components/WalletRequiredBanner";
import { 
  Shield, 
  TrendingDown, 
  Trophy, 
  Lock, 
  Zap,
  ArrowRight,
  Check,
  Wallet
} from "lucide-react";
import { useEffect, useState } from "react";
import { getPromptDismissed, setPromptDismissed } from "@/lib/wallet-prompt-storage";
import { toast } from "sonner";

export default function Landing() {
  const navigate = useNavigate();
  const { isConnected, walletDetected, isConnecting, recheckWallet } = useWallet();
  const [promptDismissed, setPromptDismissedState] = useState(getPromptDismissed());
  const [modalOpen, setModalOpen] = useState(false);

  // Auto-navigate to onboarding after wallet connection
  useEffect(() => {
    if (isConnected) {
      const timer = setTimeout(() => {
        navigate("/onboarding");
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [isConnected, navigate]);

  // Show modal when wallet not detected and not dismissed
  useEffect(() => {
    if (!walletDetected && !isConnected && !promptDismissed) {
      setModalOpen(true);
    }
  }, [walletDetected, isConnected, promptDismissed]);

  const handleDismissPrompt = () => {
    setPromptDismissed(true);
    setPromptDismissedState(true);
    setModalOpen(false);
    toast.success("You can connect your wallet anytime from the button above");
  };

  const handleSetupWallet = () => {
    setPromptDismissed(false);
    setPromptDismissedState(false);
    setModalOpen(true);
  };

  const features = [
    {
      icon: Shield,
      title: "Privacy-First",
      description: "ZK proofs on Midnight blockchain. Your CGM data is encrypted end-to-end—never exposed.",
    },
    {
      icon: TrendingDown,
      title: "Real-Time Tracking",
      description: "Connect Dexcom or Libre for live glucose monitoring with calm, helpful insights.",
    },
    {
      icon: Trophy,
      title: "Earn $GLUCO",
      description: "Stable glucose = real rewards. Every day in range mints tokens you control.",
    },
  ];

  const specs = [
    "Midnight blockchain ZK smart contracts",
    "Dexcom G6/G7 & FreeStyle Libre 2/3",
    "Biometric wallet recovery (no seed phrases)",
    "Sovereign data ownership",
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/80 border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-primary tracking-tight">
              Gluc<span className="relative inline-block">
                o
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 24 24" fill="none">
                  <path d="M4 12 Q 8 8, 12 12 T 20 12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" fill="none" />
                </svg>
              </span>very
            </h1>
            <NetworkStatus />
          </div>
          <WalletButton />
        </div>
      </header>

      {/* Wallet Install Modal */}
      <WalletInstallModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        onRecheck={recheckWallet}
        isRechecking={isConnecting}
        onDismiss={handleDismissPrompt}
      />

      {/* Persistent Banner for dismissed users */}
      {!walletDetected && !isConnected && promptDismissed && (
        <WalletRequiredBanner onSetupWallet={handleSetupWallet} />
      )}

      {/* Hero Section - always show */}
      <section className="max-w-7xl mx-auto px-6 py-20 md:py-32">
        <div className="text-center space-y-8 animate-fade-in">
          {/* Badge */}
          <div className="flex justify-center">
            <Badge className="bg-primary/20 text-primary border-primary/30 px-4 py-1.5">
              <Lock className="w-3 h-3 mr-2" />
              Powered by Midnight ZK Protocol
            </Badge>
          </div>

          {/* Wallet Required Badge for non-connected users */}
          {!walletDetected && !isConnected && (
            <div className="flex justify-center">
              <Badge className="bg-amber-500/10 border-amber-500/30 text-amber-600 dark:text-amber-500 px-4 py-1.5">
                Wallet required for full features
              </Badge>
            </div>
          )}

          {/* Headline */}
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
              Your glucose.
              <br />
              Your control.
              <br />
              <span className="text-primary">Your blue streak.</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Privacy-first diabetes management on Midnight blockchain. 
              Track your CGM, earn rewards for stable glucose, keep sovereign control.
            </p>
          </div>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            {!walletDetected && !isConnected ? (
              <Button size="lg" onClick={handleSetupWallet}>
                <Wallet className="mr-2 w-5 h-5" />
                Setup Wallet
              </Button>
            ) : (
              <WalletButton />
            )}
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => window.open("https://docs.midnight.network/", "_blank")}
            >
              Learn More
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>

          {/* Tech Specs */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8 max-w-4xl mx-auto">
            {specs.map((spec) => (
              <Card key={spec} className="glass-card p-4">
                <div className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-left">{spec}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-6 py-20 border-t border-border">
        <div className="text-center mb-16">
          <Badge className="mb-4">Features</Badge>
          <h2 className="text-4xl font-bold mb-4">Built for privacy & rewards</h2>
          <p className="text-xl text-muted-foreground">
            Zero-knowledge proofs meet continuous glucose monitoring
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={feature.title} 
              className="glass-card p-8 hover:border-primary/50 transition-all"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative mb-6">
                <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full"></div>
                <div className="relative glass-card rounded-2xl p-4 w-fit">
                  <feature.icon className="w-8 h-8 text-primary" strokeWidth={1.5} />
                </div>
              </div>
              <h3 className="text-2xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-7xl mx-auto px-6 py-20 border-t border-border">
        <div className="text-center mb-16">
          <Badge className="mb-4">Process</Badge>
          <h2 className="text-4xl font-bold mb-4">How it works</h2>
          <p className="text-xl text-muted-foreground">
            Simple, secure, sovereign
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl font-bold text-primary">1</span>
            </div>
            <h3 className="text-xl font-semibold">Connect Wallet</h3>
            <p className="text-muted-foreground">
              Create a light-client Midnight wallet with biometric recovery. No seed phrases.
            </p>
          </div>

          <div className="text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl font-bold text-primary">2</span>
            </div>
            <h3 className="text-xl font-semibold">Link Your CGM</h3>
            <p className="text-muted-foreground">
              OAuth with Dexcom or Libre. Data encrypted end-to-end on Midnight blockchain.
            </p>
          </div>

          <div className="text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl font-bold text-primary">3</span>
            </div>
            <h3 className="text-xl font-semibold">Earn $GLUCO</h3>
            <p className="text-muted-foreground">
              ZK smart contracts mint rewards for stable glucose. Your streak, your tokens.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-6 py-20 border-t border-border">
        <Card className="glass-card p-12 md:p-16 border-2 border-primary/30 text-center">
          <Zap className="w-16 h-16 text-primary mx-auto mb-6" />
          <h2 className="text-4xl font-bold mb-4">Ready to start your blue streak?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Connect your Midnight wallet and take control of your diabetes data.
          </p>
          <WalletButton />
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12">
        <div className="max-w-7xl mx-auto px-6 text-center text-muted-foreground">
          <p className="mb-2">Glucovery v1.0.0 • Powered by Midnight Network</p>
          <p className="text-sm">Your glucose. Your control. Your blue streak.</p>
        </div>
      </footer>
    </div>
  );
}

