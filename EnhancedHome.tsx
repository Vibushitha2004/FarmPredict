import { useState, useEffect } from "react";
import { useMutation } from "@tanstack/react-query";
import Header from "@/components/Header";
import EnhancedFarmDataForm from "@/components/EnhancedFarmDataForm";
import EnhancedPredictionResults from "@/components/EnhancedPredictionResults";
import ComparisonView from "@/components/ComparisonView";
import HistoryPanel from "@/components/HistoryPanel";
import PredictionChart from "@/components/PredictionChart";
import { Card, CardContent } from "@/components/ui/card";
import { Sprout } from "lucide-react";
import type { PredictionRequest, PredictionResponse } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { saveToHistory, getLastEntry } from "@/lib/localStorage";
import { useToast } from "@/hooks/use-toast";

export default function EnhancedHome() {
  const [prediction, setPrediction] = useState<PredictionResponse | null>(null);
  const [requestData, setRequestData] = useState<PredictionRequest | null>(null);
  const [formDefaults, setFormDefaults] = useState<Partial<PredictionRequest> | undefined>(undefined);
  const { toast } = useToast();

  useEffect(() => {
    const lastEntry = getLastEntry();
    if (lastEntry) {
      setFormDefaults(lastEntry);
    }
  }, []);

  const predictionMutation = useMutation({
    mutationFn: async (data: PredictionRequest) => {
      const response = await apiRequest("POST", "/api/predict", data);
      return await response.json() as PredictionResponse;
    },
    onSuccess: (data, variables) => {
      setPrediction(data);
      setRequestData(variables);
      saveToHistory(variables);
      
      toast({
        title: "Prediction Generated",
        description: "Your farm prediction has been calculated successfully.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Prediction Failed",
        description: error.message || "Failed to generate prediction. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (data: PredictionRequest) => {
    predictionMutation.mutate(data);
  };

  const handleHistorySelect = (data: PredictionRequest) => {
    setFormDefaults(data);
    toast({
      title: "History Loaded",
      description: "Previous farm data has been loaded into the form.",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        <div className="space-y-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
              Farm Prediction Calculator
            </h2>
            <p className="text-muted-foreground">
              Enter your farm data to get personalized recommendations with weather-adjusted predictions
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-6">
              <HistoryPanel onSelect={handleHistorySelect} />
              <EnhancedFarmDataForm 
                onSubmit={handleSubmit} 
                isLoading={predictionMutation.isPending}
                defaultValues={formDefaults}
              />
            </div>

            <div className="space-y-6">
              {prediction && requestData ? (
                <>
                  <EnhancedPredictionResults 
                    prediction={prediction}
                    requestData={requestData}
                  />
                  
                  {prediction.fertilizer && prediction.water && (
                    <ComparisonView
                      prediction={prediction}
                      cropType={requestData.cropType}
                      acreage={requestData.acreage}
                    />
                  )}

                  {(prediction.fertilizer || prediction.water) && (
                    <PredictionChart
                      predictionType={prediction.fertilizer ? "fertilizer" : "water"}
                      currentValue={prediction.fertilizer?.currentValue || prediction.water?.currentValue || 0}
                      recommendedValue={prediction.fertilizer?.value || prediction.water?.value || 0}
                      nitrogenValue={prediction.fertilizer?.nitrogenValue}
                      phosphorusValue={prediction.fertilizer?.phosphorusValue}
                      potassiumValue={prediction.fertilizer?.potassiumValue}
                    />
                  )}
                </>
              ) : (
                <Card className="border-dashed">
                  <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                    <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
                      <Sprout className="w-8 h-8 text-muted-foreground" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      Ready to Predict
                    </h3>
                    <p className="text-sm text-muted-foreground max-w-sm">
                      Fill out the farm data form and click "Generate Prediction" to see your personalized recommendations with alerts and expert advice
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
