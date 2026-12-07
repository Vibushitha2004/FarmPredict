import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sprout, Droplets, TrendingUp, Download, FileText } from "lucide-react";
import type { PredictionResponse, PredictionRequest } from "@shared/schema";
import { exportToCsv, exportToPdf } from "@/lib/exportUtils";
import AlertBanner from "./AlertBanner";

interface EnhancedPredictionResultsProps {
  prediction: PredictionResponse;
  requestData: PredictionRequest;
}

export default function EnhancedPredictionResults({ prediction, requestData }: EnhancedPredictionResultsProps) {
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "low": return "bg-chart-3/10 text-chart-3 border-chart-3/20";
      case "medium": return "bg-chart-4/10 text-chart-4 border-chart-4/20";
      case "high": return "bg-destructive/10 text-destructive border-destructive/20";
      default: return "";
    }
  };

  return (
    <div className="space-y-6">
      {prediction.alerts && prediction.alerts.length > 0 && (
        <AlertBanner alerts={prediction.alerts} />
      )}

      {prediction.fertilizer && (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 flex-wrap space-y-0 pb-2">
            <CardTitle className="text-base font-medium">Fertilizer Recommendation</CardTitle>
            <Badge 
              variant="outline" 
              className={getSeverityColor(prediction.fertilizer.severity)}
              data-testid="badge-fertilizer-severity"
            >
              {prediction.fertilizer.severity.toUpperCase()} Priority
            </Badge>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 text-primary">
                <Sprout className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-muted-foreground mb-1">Recommended Amount per Acre</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold font-mono text-foreground" data-testid="text-fertilizer-value">
                    {prediction.fertilizer.value}
                  </span>
                  <span className="text-sm text-muted-foreground font-medium">
                    {prediction.fertilizer.unit}
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-2 border-t">
              <div>
                <p className="text-xs text-muted-foreground mb-1">
                  Total for {requestData.acreage} acres
                </p>
                <p className="text-lg font-semibold font-mono text-foreground" data-testid="text-fertilizer-total">
                  {prediction.fertilizer.totalValue} {prediction.fertilizer.totalUnit}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Confidence</p>
                <div className="flex items-center gap-1">
                  <TrendingUp className="w-4 h-4 text-chart-3" />
                  <p className="text-lg font-semibold text-foreground">{prediction.confidence}%</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-2 border-t">
              <div className="text-center p-2 rounded-lg bg-muted/50">
                <p className="text-xs text-muted-foreground mb-1">Nitrogen (N)</p>
                <p className="text-sm font-mono font-semibold">{prediction.fertilizer.nitrogenValue}</p>
              </div>
              <div className="text-center p-2 rounded-lg bg-muted/50">
                <p className="text-xs text-muted-foreground mb-1">Phosphorus (P)</p>
                <p className="text-sm font-mono font-semibold">{prediction.fertilizer.phosphorusValue}</p>
              </div>
              <div className="text-center p-2 rounded-lg bg-muted/50">
                <p className="text-xs text-muted-foreground mb-1">Potassium (K)</p>
                <p className="text-sm font-mono font-semibold">{prediction.fertilizer.potassiumValue}</p>
              </div>
            </div>

            <div className="bg-muted/50 rounded-lg p-3">
              <p className="text-xs font-semibold mb-1">Expert Recommendation:</p>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {prediction.fertilizer.recommendation}
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {prediction.water && (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 flex-wrap space-y-0 pb-2">
            <CardTitle className="text-base font-medium">Water Recommendation</CardTitle>
            <Badge 
              variant="outline" 
              className={getSeverityColor(prediction.water.severity)}
              data-testid="badge-water-severity"
            >
              {prediction.water.severity.toUpperCase()} Priority
            </Badge>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 text-primary">
                <Droplets className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-muted-foreground mb-1">Recommended Amount per Acre</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold font-mono text-foreground" data-testid="text-water-value">
                    {prediction.water.value}
                  </span>
                  <span className="text-sm text-muted-foreground font-medium">
                    {prediction.water.unit}
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-2 border-t">
              <div>
                <p className="text-xs text-muted-foreground mb-1">
                  Total for {requestData.acreage} acres
                </p>
                <p className="text-lg font-semibold font-mono text-foreground" data-testid="text-water-total">
                  {prediction.water.totalValue} {prediction.water.totalUnit}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Confidence</p>
                <div className="flex items-center gap-1">
                  <TrendingUp className="w-4 h-4 text-chart-3" />
                  <p className="text-lg font-semibold text-foreground">{prediction.confidence}%</p>
                </div>
              </div>
            </div>

            <div className="bg-muted/50 rounded-lg p-3">
              <p className="text-xs font-semibold mb-1">Irrigation Recommendation:</p>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {prediction.water.recommendation}
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Export Results</CardTitle>
          <CardDescription>Download your prediction report for offline use</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-3">
          <Button
            variant="outline"
            onClick={() => exportToCsv(requestData, prediction)}
            data-testid="button-export-csv"
          >
            <FileText className="w-4 h-4 mr-2" />
            Download CSV
          </Button>
          <Button
            variant="outline"
            onClick={() => exportToPdf(requestData, prediction)}
            data-testid="button-export-pdf"
          >
            <Download className="w-4 h-4 mr-2" />
            Download PDF
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
