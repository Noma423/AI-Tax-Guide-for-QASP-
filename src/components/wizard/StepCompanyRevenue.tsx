import type { CompanyRevenue } from "@/lib/types";

type StepCompanyRevenueProps = {
  value: CompanyRevenue | null;
  onChange: (value: CompanyRevenue) => void;
};

const options: Array<{ value: CompanyRevenue; label: string }> = [
  { value: "yes", label: "Yes, company had revenue" },
  { value: "no", label: "No, company had no revenue" },
];

export function StepCompanyRevenue({ value, onChange }: StepCompanyRevenueProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold text-slate-900">Did the company have revenue?</h2>
      <div className="grid gap-3">
        {options.map((option) => (
          <label
            key={option.value}
            className={`cursor-pointer rounded-xl border p-4 transition ${
              value === option.value
                ? "border-brand-500 bg-brand-50"
                : "border-slate-200 bg-white hover:border-slate-300"
            }`}
          >
            <input
              type="radio"
              name="companyRevenue"
              className="mr-3"
              checked={value === option.value}
              onChange={() => onChange(option.value)}
            />
            {option.label}
          </label>
        ))}
      </div>
    </div>
  );
}
