import { AlertCircle, Info, AlertTriangle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

interface AlertBannerProps {
  alerts: Array<{
    type: "warning" | "info" | "danger";
    message: string;
  }>;
}

export default function AlertBanner({ alerts }: AlertBannerProps) {
  if (alerts.length === 0) return null;

  return (
    <div className="space-y-3" data-testid="alert-container">
      {alerts.map((alert, index) => {
        const Icon = alert.type === "danger" ? AlertCircle : alert.type === "warning" ? AlertTriangle : Info;
        const variant = alert.type === "danger" ? "destructive" : "default";
        
        return (
          <Alert key={index} variant={variant} data-testid={`alert-${alert.type}-${index}`}>
            <Icon className="h-4 w-4" />
            <AlertDescription>{alert.message}</AlertDescription>
          </Alert>
        );
      })}
    </div>
  );
}
