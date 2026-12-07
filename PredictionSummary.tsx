import PredictionSummary from '../PredictionSummary';

export default function PredictionSummaryExample() {
  return (
    <PredictionSummary
      predictionType="fertilizer"
      value={45.2}
      cropType="wheat"
      acreage={5}
    />
  );
}
