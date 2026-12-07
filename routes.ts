import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { predictionRequestSchema, type PredictionRequest, type PredictionResponse } from "@shared/schema";

function calculatePrediction(data: PredictionRequest): PredictionResponse {
  const {
    soilMoisture,
    nitrogen,
    phosphorus,
    potassium,
    cropType,
    acreage,
    predictionType,
    unitSystem,
    temperature,
    rainfall,
  } = data;

  const cropFactors: Record<string, { water: number; fertilizer: number; targetN: number; targetP: number; targetK: number }> = {
    wheat: { water: 1.0, fertilizer: 1.0, targetN: 50, targetP: 30, targetK: 40 },
    corn: { water: 1.3, fertilizer: 1.4, targetN: 60, targetP: 35, targetK: 45 },
    rice: { water: 1.8, fertilizer: 1.2, targetN: 55, targetP: 28, targetK: 38 },
    soybean: { water: 1.1, fertilizer: 0.8, targetN: 30, targetP: 25, targetK: 35 },
    cotton: { water: 1.4, fertilizer: 1.3, targetN: 58, targetP: 32, targetK: 42 },
    potato: { water: 1.2, fertilizer: 1.5, targetN: 65, targetP: 38, targetK: 50 },
    tomato: { water: 1.25, fertilizer: 1.6, targetN: 70, targetP: 40, targetK: 55 },
  };

  const factor = cropFactors[cropType];
  const alerts: Array<{ type: "warning" | "info" | "danger"; message: string }> = [];

  let weatherAdjustment = 1.0;
  if (temperature !== undefined) {
    if (temperature > 35) {
      weatherAdjustment += 0.2;
      alerts.push({
        type: "warning",
        message: "High temperature detected. Water requirements increased by 20%.",
      });
    } else if (temperature < 10) {
      weatherAdjustment -= 0.1;
      alerts.push({
        type: "info",
        message: "Cool temperature detected. Water requirements decreased slightly.",
      });
    }
  }

  if (rainfall !== undefined && rainfall > 0) {
    const rainfallAdjustment = Math.min(0.3, rainfall / 100);
    weatherAdjustment -= rainfallAdjustment;
    alerts.push({
      type: "info",
      message: `Recent rainfall (${rainfall}mm) reduces water requirements.`,
    });
  }

  const response: PredictionResponse = {
    alerts,
    confidence: 92,
  };

  if (predictionType === "water" || predictionType === "both") {
    const baseWater = unitSystem === "metric" ? 500 : 133;
    const moistureAdjustment = (100 - soilMoisture) / 100;
    const waterNeeded = baseWater * factor.water * (1 + moistureAdjustment) * weatherAdjustment;
    const currentWater = baseWater * (1 + (50 - soilMoisture) / 100);
    
    const waterUnit = unitSystem === "metric" ? "L/acre" : "gal/acre";
    const totalWaterUnit = unitSystem === "metric" ? "liters" : "gallons";
    
    let severity: "low" | "medium" | "high" = "medium";
    if (waterNeeded < baseWater * 0.8) severity = "low";
    else if (waterNeeded > baseWater * 1.5) severity = "high";

    if (severity === "high") {
      alerts.push({
        type: "danger",
        message: "High water requirement detected. Ensure adequate irrigation capacity.",
      });
    }

    response.water = {
      value: Math.round(waterNeeded * 10) / 10,
      unit: waterUnit,
      totalValue: Math.round(waterNeeded * acreage * 10) / 10,
      totalUnit: totalWaterUnit,
      currentValue: Math.round(currentWater * 10) / 10,
      severity,
      recommendation: severity === "high" 
        ? "Consider drip irrigation for efficiency. Monitor soil moisture daily."
        : severity === "low"
        ? "Current moisture levels are adequate. Minimal irrigation needed."
        : "Regular irrigation schedule recommended. Adjust based on weather.",
    };
  }

  if (predictionType === "fertilizer" || predictionType === "both") {
    const nDeficit = Math.max(0, factor.targetN - nitrogen);
    const pDeficit = Math.max(0, factor.targetP - phosphorus);
    const kDeficit = Math.max(0, factor.targetK - potassium);

    const nFertilizer = nDeficit * factor.fertilizer;
    const pFertilizer = pDeficit * factor.fertilizer;
    const kFertilizer = kDeficit * factor.fertilizer;

    const totalFertilizer = nFertilizer + pFertilizer + kFertilizer;
    const currentFertilizer = totalFertilizer * 0.65;

    const fertilizerUnit = unitSystem === "metric" ? "kg/acre" : "lbs/acre";
    const totalFertilizerUnit = unitSystem === "metric" ? "kg" : "lbs";
    
    const convertedTotal = unitSystem === "imperial" ? totalFertilizer * 2.20462 : totalFertilizer;
    const convertedCurrent = unitSystem === "imperial" ? currentFertilizer * 2.20462 : currentFertilizer;
    const convertedN = unitSystem === "imperial" ? nFertilizer * 2.20462 : nFertilizer;
    const convertedP = unitSystem === "imperial" ? pFertilizer * 2.20462 : pFertilizer;
    const convertedK = unitSystem === "imperial" ? kFertilizer * 2.20462 : kFertilizer;

    let severity: "low" | "medium" | "high" = "medium";
    if (totalFertilizer < 20) severity = "low";
    else if (totalFertilizer > 80) severity = "high";

    if (severity === "high") {
      alerts.push({
        type: "danger",
        message: "High fertilizer requirement detected. Apply in split doses to avoid runoff.",
      });
    }

    if (totalFertilizer > 100) {
      alerts.push({
        type: "warning",
        message: "Fertilizer amount exceeds recommended safe limit. Consult an agronomist.",
      });
    }

    response.fertilizer = {
      value: Math.round(convertedTotal * 10) / 10,
      unit: fertilizerUnit,
      totalValue: Math.round(convertedTotal * acreage * 10) / 10,
      totalUnit: totalFertilizerUnit,
      currentValue: Math.round(convertedCurrent * 10) / 10,
      nitrogenValue: Math.round(convertedN * 10) / 10,
      phosphorusValue: Math.round(convertedP * 10) / 10,
      potassiumValue: Math.round(convertedK * 10) / 10,
      severity,
      recommendation: severity === "high"
        ? "Apply fertilizer in 2-3 split doses. First at planting, second during vegetative growth, third during flowering."
        : severity === "low"
        ? "Soil nutrient levels are adequate. Light fertilization recommended for optimal yield."
        : "Apply fertilizer according to crop growth stages. Monitor plant health regularly.",
    };
  }

  return response;
}

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/predict", async (req, res) => {
    try {
      const data = predictionRequestSchema.parse(req.body);
      const prediction = calculatePrediction(data);
      return res.json(prediction);
    } catch (error: any) {
      if (error.name === "ZodError") {
        return res.status(400).json({ 
          error: "Validation failed", 
          details: error.errors 
        });
      }
      return res.status(400).json({ 
        error: error.message || "An unexpected error occurred" 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
