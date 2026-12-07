import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

interface UnitSelectorProps {
  value: "metric" | "imperial";
  onChange: (value: "metric" | "imperial") => void;
}

export default function UnitSelector({ value, onChange }: UnitSelectorProps) {
  return (
    <div className="space-y-2">
      <Label className="text-sm font-medium">Unit System</Label>
      <RadioGroup
        value={value}
        onValueChange={(v) => onChange(v as "metric" | "imperial")}
        className="flex flex-row gap-4"
      >
        <div className="flex items-center space-x-2">
          <RadioGroupItem value="metric" id="metric" data-testid="radio-metric" />
          <Label htmlFor="metric" className="font-normal cursor-pointer">
            Metric (kg, L)
          </Label>
        </div>
        <div className="flex items-center space-x-2">
          <RadioGroupItem value="imperial" id="imperial" data-testid="radio-imperial" />
          <Label htmlFor="imperial" className="font-normal cursor-pointer">
            Imperial (lbs, gal)
          </Label>
        </div>
      </RadioGroup>
    </div>
  );
}
