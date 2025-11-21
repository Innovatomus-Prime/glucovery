import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  TrendingUp, 
  Flame, 
  Award, 
  Settings, 
  Plus,
  Activity
} from "lucide-react";
import GlucoseChart from "@/components/GlucoseChart";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen pb-24">
      {/* Header */}
      <header className="sticky top-0 z-10 backdrop-blur-xl bg-background/80 border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-primary">Glucovery</h1>
            <p className="text-sm text-muted-foreground">Your blue streak</p>
          </div>
          <Button variant="ghost" size="icon" onClick={() => navigate("/settings")}>
            <Settings className="w-5 h-5" />
          </Button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8 space-y-6">
        {/* Current Glucose - Hero Card */}
        <Card className="glass-card p-8 border-2 border-success/20 animate-fade-in">
          <div className="flex items-start justify-between mb-6">
            <div>
              <p className="text-sm text-muted-foreground mb-2">Current glucose</p>
              <div className="flex items-baseline gap-3">
                <span className="text-6xl font-bold glucose-number text-success">
                  124
                </span>
                <span className="text-2xl text-muted-foreground">mg/dL</span>
              </div>
              <div className="flex items-center gap-2 mt-3">
                <TrendingUp className="w-4 h-4 text-success" />
                <span className="text-sm text-muted-foreground">+3 mg/dL in 15 min</span>
              </div>
            </div>
            <Badge className="bg-success/20 text-success border-success/30">
              In range
            </Badge>
          </div>

          {/* Mini Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <Flame className="w-4 h-4 text-primary" />
                <span className="text-2xl font-bold glucose-number">12</span>
              </div>
              <p className="text-xs text-muted-foreground">Day streak</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <Award className="w-4 h-4 text-primary" />
                <span className="text-2xl font-bold glucose-number">28</span>
              </div>
              <p className="text-xs text-muted-foreground">GlucoPoints</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <Activity className="w-4 h-4 text-primary" />
                <span className="text-2xl font-bold glucose-number">87%</span>
              </div>
              <p className="text-xs text-muted-foreground">Time in range</p>
            </div>
          </div>
        </Card>

        {/* Glucose Chart */}
        <Card className="glass-card p-6 animate-fade-in">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Last 24 hours</h2>
            <Badge variant="outline" className="text-xs">
              70-180 mg/dL target
            </Badge>
          </div>
          <GlucoseChart />
        </Card>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-4">
          <Card 
            className="glass-card p-6 cursor-pointer hover:border-primary/50 transition-colors"
            onClick={() => navigate("/connect-cgm")}
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold mb-1">Connect CGM</h3>
                <p className="text-sm text-muted-foreground">
                  Link your Dexcom or Libre
                </p>
              </div>
              <Plus className="w-6 h-6 text-primary" />
            </div>
          </Card>

          <Card 
            className="glass-card p-6 cursor-pointer hover:border-primary/50 transition-colors"
            onClick={() => navigate("/rewards")}
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold mb-1">Rewards Vault</h3>
                <p className="text-sm text-muted-foreground">
                  View your $GLUCO balance
                </p>
              </div>
              <Award className="w-6 h-6 text-primary" />
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
