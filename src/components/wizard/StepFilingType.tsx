import type { FilingType } from "@/lib/types";
import { FILING_TYPE_LABELS } from "@/lib/recommendation/reasons";

type StepFilingTypeProps = {
  value: FilingType | null;
  onChange: (value: FilingType) => void;
};

const options: FilingType[] = ["personal", "freelancer", "incorporated"];

export function StepFilingType({ value, onChange }: StepFilingTypeProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold text-slate-900">What are you filing for?</h2>
      <div className="grid gap-3">
        {options.map((option) => (
          <label
            key={option}
            className={`cursor-pointer rounded-xl border p-4 transition ${
              value === option
                ? "border-brand-500 bg-brand-50"
                : "border-slate-200 bg-white hover:border-slate-300"
            }`}
          >
            <input
              type="radio"
              name="filingType"
              className="mr-3"
              checked={value === option}
              onChange={() => onChange(option)}
            />
            {FILING_TYPE_LABELS[option]}
          </label>
        ))}
      </div>
    </div>
  );
}
