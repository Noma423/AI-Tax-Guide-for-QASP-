import type { HelpPreference } from "@/lib/types";
import { HELP_PREFERENCE_LABELS } from "@/lib/recommendation/reasons";

type StepHelpPreferenceProps = {
  value: HelpPreference | null;
  onChange: (value: HelpPreference) => void;
};

const options: HelpPreference[] = ["self", "expert-help", "expert-file"];

export function StepHelpPreference({ value, onChange }: StepHelpPreferenceProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold text-slate-900">How much help do you want?</h2>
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
              name="helpPreference"
              className="mr-3"
              checked={value === option}
              onChange={() => onChange(option)}
            />
            {HELP_PREFERENCE_LABELS[option]}
          </label>
        ))}
      </div>
    </div>
  );
}
