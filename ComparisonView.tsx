import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sprout, Droplets, ArrowRight } from "lucide-react";
import type { PredictionResponse } from "@shared/schema";

interface ComparisonViewProps {
  prediction: PredictionResponse;
  cropType: string;
  acreage: number;
}

export default function ComparisonView({ prediction, cropType, acreage }: ComparisonViewProps) {
  if (!prediction.fertilizer || !prediction.water) {
    return null;
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "low": return "text-chart-3";
      case "medium": return "text-chart-4";
      case "high": return "text-destructive";
      default: return "text-foreground";
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          Side-by-Side Comparison
        </CardTitle>
        <CardDescription>
          Compare fertilizer and water requirements for {cropType}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3 p-4 rounded-lg border bg-accent/5">
            <div className="flex items-center gap-2 mb-2">
              <Sprout className="w-5 h-5 text-primary" />
              <h3 className="font-semibold">Fertilizer</h3>
              <Badge variant="secondary" className={getSeverityColor(prediction.fertilizer.severity)}>
                {prediction.fertilizer.severity}
              </Badge>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between items-baseline">
                <span className="text-sm text-muted-foreground">Per Acre:</span>
                <span className="font-mono font-semibold">
                  {prediction.fertilizer.value} {prediction.fertilizer.unit}
                </span>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="text-sm text-muted-foreground">Total ({acreage}ac):</span>
                <span className="font-mono font-semibold">
                  {prediction.fertilizer.totalValue} {prediction.fertilizer.totalUnit}
                </span>
              </div>
            </div>

            <div className="pt-2 border-t">
              <p className="text-xs text-muted-foreground">NPK Breakdown:</p>
              <div className="grid grid-cols-3 gap-2 mt-2">
                <div className="text-center">
                  <div className="text-xs text-muted-foreground">N</div>
                  <div className="text-sm font-mono font-semibold">{prediction.fertilizer.nitrogenValue}</div>
                </div>
                <div className="text-center">
                  <div className="text-xs text-muted-foreground">P</div>
                  <div className="text-sm font-mono font-semibold">{prediction.fertilizer.phosphorusValue}</div>
                </div>
                <div className="text-center">
                  <div className="text-xs text-muted-foreground">K</div>
                  <div className="text-sm font-mono font-semibold">{prediction.fertilizer.potassiumValue}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-3 p-4 rounded-lg border bg-accent/5">
            <div className="flex items-center gap-2 mb-2">
              <Droplets className="w-5 h-5 text-primary" />
              <h3 className="font-semibold">Water</h3>
              <Badge variant="secondary" className={getSeverityColor(prediction.water.severity)}>
                {prediction.water.severity}
              </Badge>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between items-baseline">
                <span className="text-sm text-muted-foreground">Per Acre:</span>
                <span className="font-mono font-semibold">
                  {prediction.water.value} {prediction.water.unit}
                </span>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="text-sm text-muted-foreground">Total ({acreage}ac):</span>
                <span className="font-mono font-semibold">
                  {prediction.water.totalValue} {prediction.water.totalUnit}
                </span>
              </div>
            </div>

            <div className="pt-2 border-t">
              <p className="text-xs text-muted-foreground">Irrigation Notes:</p>
              <p className="text-xs mt-1">
                {prediction.water.severity === "high" 
                  ? "High water demand - ensure adequate supply"
                  : prediction.water.severity === "low"
                  ? "Low water demand - monitor only"
                  : "Moderate water demand - regular schedule"}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-4 p-3 bg-muted/30 rounded-lg">
          <p className="text-xs text-muted-foreground text-center">
            Both recommendations are optimized for {cropType} cultivation on {acreage} acres
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
