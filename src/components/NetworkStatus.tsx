import { useWallet } from "@/contexts/WalletContext";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, CheckCircle2 } from "lucide-react";

export default function NetworkStatus() {
  const { isConnected, network, error } = useWallet();

  if (error) {
    return (
      <Badge variant="destructive" className="gap-1.5">
        <AlertCircle className="w-3 h-3" />
        Connection Error
      </Badge>
    );
  }

  if (!isConnected) {
    return null;
  }

  return (
    <Badge variant="outline" className="gap-1.5 bg-success/10 text-success border-success/30">
      <CheckCircle2 className="w-3 h-3" />
      {network.name}
    </Badge>
  );
}
