import PredictionChart from '../PredictionChart';

export default function PredictionChartExample() {
  return (
    <PredictionChart
      predictionType="fertilizer"
      currentValue={30}
      recommendedValue={45.2}
      nitrogenValue={18}
      phosphorusValue={12}
      potassiumValue={15.2}
    />
  );
}
