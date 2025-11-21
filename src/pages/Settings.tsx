import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { 
  ArrowLeft, 
  Moon, 
  Gauge, 
  Shield, 
  LogOut,
  ChevronRight 
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Settings() {
  const navigate = useNavigate();
  const [units, setUnits] = useState<"mgdl" | "mmol">("mgdl");

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-10 backdrop-blur-xl bg-background/80 border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate("/dashboard")}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold">Settings</h1>
            <p className="text-sm text-muted-foreground">Manage your preferences</p>
          </div>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-6 py-8 space-y-6">
        {/* Display Settings */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Display</h3>
          
          <Card className="glass-card p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Moon className="w-5 h-5 text-muted-foreground" />
                <div>
                  <Label>Dark Mode</Label>
                  <p className="text-sm text-muted-foreground">Enabled by default</p>
                </div>
              </div>
              <Switch defaultChecked />
            </div>
          </Card>

          <Card className="glass-card p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Gauge className="w-5 h-5 text-muted-foreground" />
                <div>
                  <Label>Glucose Units</Label>
                  <p className="text-sm text-muted-foreground">
                    {units === "mgdl" ? "mg/dL" : "mmol/L"}
                  </p>
                </div>
              </div>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setUnits(units === "mgdl" ? "mmol" : "mgdl")}
              >
                Switch to {units === "mgdl" ? "mmol/L" : "mg/dL"}
              </Button>
            </div>
          </Card>
        </div>

        {/* Privacy Settings */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Privacy & Security</h3>
          
          <Card 
            className="glass-card p-4 hover:border-primary/50 transition-colors cursor-pointer"
            onClick={() => {}}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Shield className="w-5 h-5 text-muted-foreground" />
                <div>
                  <Label>Shared Access</Label>
                  <p className="text-sm text-muted-foreground">Manage doctor permissions</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </div>
          </Card>

          <Card 
            className="glass-card p-4 hover:border-primary/50 transition-colors cursor-pointer"
            onClick={() => {}}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Shield className="w-5 h-5 text-muted-foreground" />
                <div>
                  <Label>Connected Devices</Label>
                  <p className="text-sm text-muted-foreground">View linked CGMs</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </div>
          </Card>

          <Card className="glass-card p-4">
            <Button 
              variant="destructive" 
              className="w-full"
              onClick={() => {}}
            >
              <LogOut className="w-4 h-4 mr-2" />
              Revoke All Sharing
            </Button>
            <p className="text-xs text-muted-foreground text-center mt-2">
              Immediately stop all data sharing. Your glucose data stays encrypted.
            </p>
          </Card>
        </div>

        {/* About */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">About</h3>
          
          <Card className="glass-card p-4">
            <div className="text-center space-y-2">
              <p className="font-semibold">Glucovery v1.0.0</p>
              <p className="text-sm text-muted-foreground">
                Powered by Midnight blockchain
              </p>
              <p className="text-xs text-muted-foreground">
                Your glucose. Your control. Your blue streak.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
