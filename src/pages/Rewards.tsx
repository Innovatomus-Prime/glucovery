import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Coins, TrendingUp, Gift, ExternalLink } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Rewards() {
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
            <h1 className="text-2xl font-bold">Rewards Vault</h1>
            <p className="text-sm text-muted-foreground">Your $GLUCO tokens</p>
          </div>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-6 py-8 space-y-6">
        {/* Balance Card */}
        <Card className="glass-card p-8 border-2 border-primary/30 animate-fade-in">
          <div className="flex items-center gap-3 mb-4">
            <Coins className="w-6 h-6 text-primary" />
            <h2 className="text-lg font-semibold">Total Balance</h2>
          </div>
          
          <div className="flex items-baseline gap-3 mb-2">
            <span className="text-5xl font-bold glucose-number text-primary">
              284
            </span>
            <span className="text-2xl text-muted-foreground">$GLUCO</span>
          </div>
          
          <p className="text-sm text-muted-foreground mb-6">
            ≈ $12.40 USD • Powered by Midnight blockchain
          </p>
          
          <div className="flex gap-3">
            <Button className="flex-1">
              Redeem Rewards
            </Button>
            <Button variant="outline" size="icon">
              <ExternalLink className="w-4 h-4" />
            </Button>
          </div>
        </Card>

        {/* Recent Earnings */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Recent Earnings</h3>
          
          <Card className="glass-card p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-success/20 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-success" />
                </div>
                <div>
                  <p className="font-medium">12-day streak bonus</p>
                  <p className="text-sm text-muted-foreground">Today at 11:59 PM</p>
                </div>
              </div>
              <span className="font-bold glucose-number text-success">+28</span>
            </div>
          </Card>

          <Card className="glass-card p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium">24h in-range</p>
                  <p className="text-sm text-muted-foreground">Yesterday at 11:59 PM</p>
                </div>
              </div>
              <span className="font-bold glucose-number text-primary">+20</span>
            </div>
          </Card>

          <Card className="glass-card p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium">Weekly consistency</p>
                  <p className="text-sm text-muted-foreground">2 days ago</p>
                </div>
              </div>
              <span className="font-bold glucose-number text-primary">+50</span>
            </div>
          </Card>
        </div>

        {/* Redemption Partners */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Redemption Partners</h3>
          
          <Card className="glass-card p-4 hover:border-primary/50 transition-colors cursor-pointer">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center">
                  <Gift className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="font-medium">Health Store Credits</p>
                  <p className="text-sm text-muted-foreground">100 $GLUCO = $5 off</p>
                </div>
              </div>
              <Badge>Soon</Badge>
            </div>
          </Card>

          <Card className="glass-card p-4 hover:border-primary/50 transition-colors cursor-pointer">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center">
                  <Gift className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="font-medium">Diabetes Supplies</p>
                  <p className="text-sm text-muted-foreground">200 $GLUCO = Free shipping</p>
                </div>
              </div>
              <Badge>Soon</Badge>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
