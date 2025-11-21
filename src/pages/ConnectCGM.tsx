import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Smartphone, Shield } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function ConnectCGM() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-10 backdrop-blur-xl bg-background/80 border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate("/dashboard")}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold">Connect CGM</h1>
            <p className="text-sm text-muted-foreground">Link your continuous glucose monitor</p>
          </div>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-6 py-8 space-y-6">
        {/* Privacy Notice */}
        <Card className="glass-card p-6 border-primary/30 animate-fade-in">
          <div className="flex items-start gap-4">
            <Shield className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-semibold mb-2">Your data. Your rules.</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                All CGM data is encrypted end-to-end on Midnight blockchain. 
                We never see your glucose readings. Share only what your doctor needs—nothing more.
              </p>
            </div>
          </div>
        </Card>

        {/* Dexcom Card */}
        <Card className="glass-card p-6 hover:border-primary/50 transition-all cursor-pointer group">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center">
                <Smartphone className="w-7 h-7 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Dexcom</h3>
                <p className="text-sm text-muted-foreground">G6 & G7 supported</p>
              </div>
            </div>
            <Badge variant="outline">Official API</Badge>
          </div>
          
          <p className="text-sm text-muted-foreground mb-4">
            Connect via official Dexcom OAuth v3. Real-time glucose data synced every 5 minutes.
          </p>
          
          <Button className="w-full group-hover:bg-primary/90">
            Connect Dexcom
          </Button>
        </Card>

        {/* Libre Card */}
        <Card className="glass-card p-6 hover:border-primary/50 transition-all cursor-pointer group">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center">
                <Smartphone className="w-7 h-7 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">FreeStyle Libre</h3>
                <p className="text-sm text-muted-foreground">Libre 2 & 3 supported</p>
              </div>
            </div>
            <Badge variant="outline">LibreLinkUp</Badge>
          </div>
          
          <p className="text-sm text-muted-foreground mb-4">
            Connect via LibreLinkUp or Thryve integration. Automatic glucose sync when you scan.
          </p>
          
          <Button className="w-full group-hover:bg-primary/90">
            Connect Libre
          </Button>
        </Card>

        {/* Help Text */}
        <p className="text-center text-sm text-muted-foreground">
          Don't see your CGM? More integrations coming soon.
        </p>
      </div>
    </div>
  );
}
