import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Droplets, Sprout, HelpCircle, CloudRain, Thermometer } from "lucide-react";
import { predictionRequestSchema, type PredictionRequest } from "@shared/schema";
import UnitSelector from "./UnitSelector";

interface EnhancedFarmDataFormProps {
  onSubmit: (data: PredictionRequest) => void;
  isLoading?: boolean;
  defaultValues?: Partial<PredictionRequest>;
}

export default function EnhancedFarmDataForm({ 
  onSubmit, 
  isLoading = false,
  defaultValues 
}: EnhancedFarmDataFormProps) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<PredictionRequest>({
    resolver: zodResolver(predictionRequestSchema),
    defaultValues: defaultValues || {
      predictionType: "fertilizer",
      unitSystem: "metric",
      soilMoisture: 45,
      nitrogen: 20,
      phosphorus: 15,
      potassium: 25,
      acreage: 5,
    },
  });

  useEffect(() => {
    if (defaultValues) {
      reset(defaultValues);
    }
  }, [defaultValues, reset]);

  const predictionType = watch("predictionType");
  const cropType = watch("cropType");
  const unitSystem = watch("unitSystem");

  const validateRange = (field: string, value: number, min: number, max: number) => {
    if (value < min || value > max) {
      return `${field} should be between ${min} and ${max}`;
    }
    return null;
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sprout className="w-5 h-5 text-primary" />
          Enter Farm Data
        </CardTitle>
        <CardDescription>
          Provide your soil, crop, and weather information for accurate predictions
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <UnitSelector
            value={unitSystem}
            onChange={(value) => setValue("unitSystem", value)}
          />

          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">Soil Data</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Label htmlFor="soilMoisture" data-testid="label-soil-moisture">
                    Soil Moisture (%)
                  </Label>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <HelpCircle className="w-4 h-4 text-muted-foreground cursor-help" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="max-w-xs">Current moisture level in soil. 0-100%. Optimal range: 40-60%</p>
                    </TooltipContent>
                  </Tooltip>
                </div>
                <Input
                  id="soilMoisture"
                  type="number"
                  step="0.1"
                  placeholder="e.g., 45"
                  data-testid="input-soil-moisture"
                  {...register("soilMoisture", { valueAsNumber: true })}
                />
                {errors.soilMoisture && (
                  <p className="text-sm text-destructive">{errors.soilMoisture.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Label htmlFor="nitrogen" data-testid="label-nitrogen">
                    Nitrogen (N) - kg/ha
                  </Label>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <HelpCircle className="w-4 h-4 text-muted-foreground cursor-help" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="max-w-xs">Nitrogen content in soil. Optimal range varies by crop: 40-80 kg/ha</p>
                    </TooltipContent>
                  </Tooltip>
                </div>
                <Input
                  id="nitrogen"
                  type="number"
                  step="0.1"
                  placeholder="e.g., 20"
                  data-testid="input-nitrogen"
                  {...register("nitrogen", { valueAsNumber: true })}
                />
                {errors.nitrogen && (
                  <p className="text-sm text-destructive">{errors.nitrogen.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Label htmlFor="phosphorus" data-testid="label-phosphorus">
                    Phosphorus (P) - kg/ha
                  </Label>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <HelpCircle className="w-4 h-4 text-muted-foreground cursor-help" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="max-w-xs">Phosphorus content in soil. Optimal range: 25-40 kg/ha</p>
                    </TooltipContent>
                  </Tooltip>
                </div>
                <Input
                  id="phosphorus"
                  type="number"
                  step="0.1"
                  placeholder="e.g., 15"
                  data-testid="input-phosphorus"
                  {...register("phosphorus", { valueAsNumber: true })}
                />
                {errors.phosphorus && (
                  <p className="text-sm text-destructive">{errors.phosphorus.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Label htmlFor="potassium" data-testid="label-potassium">
                    Potassium (K) - kg/ha
                  </Label>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <HelpCircle className="w-4 h-4 text-muted-foreground cursor-help" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="max-w-xs">Potassium content in soil. Optimal range: 35-50 kg/ha</p>
                    </TooltipContent>
                  </Tooltip>
                </div>
                <Input
                  id="potassium"
                  type="number"
                  step="0.1"
                  placeholder="e.g., 25"
                  data-testid="input-potassium"
                  {...register("potassium", { valueAsNumber: true })}
                />
                {errors.potassium && (
                  <p className="text-sm text-destructive">{errors.potassium.message}</p>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">Crop Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="cropType" data-testid="label-crop-type">
                  Crop Type
                </Label>
                <Select
                  value={cropType}
                  onValueChange={(value) => setValue("cropType", value as any)}
                >
                  <SelectTrigger id="cropType" data-testid="select-crop-type">
                    <SelectValue placeholder="Select crop type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="wheat">Wheat</SelectItem>
                    <SelectItem value="corn">Corn</SelectItem>
                    <SelectItem value="rice">Rice</SelectItem>
                    <SelectItem value="soybean">Soybean</SelectItem>
                    <SelectItem value="cotton">Cotton</SelectItem>
                    <SelectItem value="potato">Potato</SelectItem>
                    <SelectItem value="tomato">Tomato</SelectItem>
                  </SelectContent>
                </Select>
                {errors.cropType && (
                  <p className="text-sm text-destructive">{errors.cropType.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Label htmlFor="acreage" data-testid="label-acreage">
                    Acreage (acres)
                  </Label>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <HelpCircle className="w-4 h-4 text-muted-foreground cursor-help" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="max-w-xs">Total farm area in acres</p>
                    </TooltipContent>
                  </Tooltip>
                </div>
                <Input
                  id="acreage"
                  type="number"
                  step="0.1"
                  placeholder="e.g., 5"
                  data-testid="input-acreage"
                  {...register("acreage", { valueAsNumber: true })}
                />
                {errors.acreage && (
                  <p className="text-sm text-destructive">{errors.acreage.message}</p>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">Weather Conditions (Optional)</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Thermometer className="w-4 h-4 text-muted-foreground" />
                  <Label htmlFor="temperature" data-testid="label-temperature">
                    Temperature (°C)
                  </Label>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <HelpCircle className="w-4 h-4 text-muted-foreground cursor-help" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="max-w-xs">Average daily temperature. Affects water requirements.</p>
                    </TooltipContent>
                  </Tooltip>
                </div>
                <Input
                  id="temperature"
                  type="number"
                  step="0.1"
                  placeholder="e.g., 25"
                  data-testid="input-temperature"
                  {...register("temperature", { valueAsNumber: true })}
                />
                {errors.temperature && (
                  <p className="text-sm text-destructive">{errors.temperature.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <CloudRain className="w-4 h-4 text-muted-foreground" />
                  <Label htmlFor="rainfall" data-testid="label-rainfall">
                    Recent Rainfall (mm)
                  </Label>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <HelpCircle className="w-4 h-4 text-muted-foreground cursor-help" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="max-w-xs">Rainfall in the last 7 days. Reduces irrigation needs.</p>
                    </TooltipContent>
                  </Tooltip>
                </div>
                <Input
                  id="rainfall"
                  type="number"
                  step="0.1"
                  placeholder="e.g., 15"
                  data-testid="input-rainfall"
                  {...register("rainfall", { valueAsNumber: true })}
                />
                {errors.rainfall && (
                  <p className="text-sm text-destructive">{errors.rainfall.message}</p>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <Label className="text-sm font-semibold" data-testid="label-prediction-type">
              Prediction Type
            </Label>
            <RadioGroup
              value={predictionType}
              onValueChange={(value) => setValue("predictionType", value as any)}
              className="flex flex-col sm:flex-row gap-4"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="fertilizer" id="fertilizer" data-testid="radio-fertilizer" />
                <Label
                  htmlFor="fertilizer"
                  className="font-normal cursor-pointer flex items-center gap-2"
                >
                  <Sprout className="w-4 h-4 text-primary" />
                  Fertilizer Only
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="water" id="water" data-testid="radio-water" />
                <Label
                  htmlFor="water"
                  className="font-normal cursor-pointer flex items-center gap-2"
                >
                  <Droplets className="w-4 h-4 text-primary" />
                  Water Only
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="both" id="both" data-testid="radio-both" />
                <Label
                  htmlFor="both"
                  className="font-normal cursor-pointer flex items-center gap-2"
                >
                  Both
                </Label>
              </div>
            </RadioGroup>
          </div>

          <Button
            type="submit"
            className="w-full md:w-auto"
            size="lg"
            disabled={isLoading}
            data-testid="button-predict"
          >
            {isLoading ? "Calculating..." : "Generate Prediction"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
