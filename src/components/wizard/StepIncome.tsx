import type { IncomeSource } from "@/lib/types";
import { INCOME_SOURCE_LABELS } from "@/lib/recommendation/reasons";

type StepIncomeProps = {
  values: IncomeSource[];
  onToggle: (value: IncomeSource) => void;
};

const options = Object.keys(INCOME_SOURCE_LABELS) as IncomeSource[];

export function StepIncome({ values, onToggle }: StepIncomeProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold text-slate-900">
        Which income sources apply to you?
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
            {INCOME_SOURCE_LABELS[option]}
          </label>
        ))}
      </div>
    </div>
  );
}
