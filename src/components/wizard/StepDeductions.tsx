import type { Deduction } from "@/lib/types";
import { DEDUCTION_LABELS } from "@/lib/recommendation/reasons";

type StepDeductionsProps = {
  values: Deduction[];
  onToggle: (value: Deduction) => void;
};

const options = Object.keys(DEDUCTION_LABELS) as Deduction[];

export function StepDeductions({ values, onToggle }: StepDeductionsProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold text-slate-900">
        Which deductions or expenses apply to you?
      </h2>
      <p className="text-sm text-slate-500">Select all that apply.</p>
      <div className="grid gap-3 sm:grid-cols-2">
        {options.map((option) => (
          <label
            key={option}
            className={`cursor-pointer rounded-xl border p-4 transition ${
              values.includes(option)
                ? "border-brand-500 bg-brand-50"
                : "border-slate-200 bg-white hover:border-slate-300"
            }`}
          >
            <input
              type="checkbox"
              className="mr-3"
              checked={values.includes(option)}
              onChange={() => onToggle(option)}
            />
            {DEDUCTION_LABELS[option]}
          </label>
        ))}
      </div>
    </div>
  );
}
