import type { IncomeSource, Deduction, HelpPreference, FilingType } from "@/lib/types";

export const INCOME_SOURCE_LABELS: Record<IncomeSource, string> = {
  salaryIncome: "Salary income",
  studentIncome: "Student income",
  investmentIncome: "Investment income",
  capitalGains: "Capital gains",
  rentalIncome: "Rental income",
  freelanceIncome: "Freelance income",
  gigWorkIncome: "Gig-work income",
  businessRevenue: "Business revenue",
  foreignIncome: "Foreign income",
};

export const DEDUCTION_LABELS: Record<Deduction, string> = {
  medicalExpenses: "Medical expenses",
  donations: "Donations",
  employmentExpenses: "Employment expenses",
  homeOfficeExpenses: "Home-office expenses",
  vehicleExpenses: "Vehicle expenses",
  businessExpenses: "Business expenses",
  noSpecialDeductions: "No special deductions",
};

export const FILING_TYPE_LABELS: Record<FilingType, string> = {
  personal: "Personal return",
  freelancer: "Freelancer / self-employed",
  incorporated: "Incorporated company",
};

export const HELP_PREFERENCE_LABELS: Record<HelpPreference, string> = {
  self: "I want to file myself",
  "expert-help": "I want expert help while filing",
  "expert-file": "I want an expert to file for me",
};

export function labelIncome(source: IncomeSource): string {
  return INCOME_SOURCE_LABELS[source];
}

export function labelDeduction(deduction: Deduction): string {
  return DEDUCTION_LABELS[deduction];
}

export function labelFilingType(filingType: FilingType): string {
  return FILING_TYPE_LABELS[filingType];
}

export function labelHelpPreference(preference: HelpPreference): string {
  return HELP_PREFERENCE_LABELS[preference];
}

export function inputLabel(key: string): string {
  if (key.startsWith("companyRevenue:")) {
    return key.endsWith(":yes")
      ? "Company had revenue"
      : "Company had no revenue";
  }
  if (key in INCOME_SOURCE_LABELS) {
    return INCOME_SOURCE_LABELS[key as IncomeSource];
  }
  if (key in DEDUCTION_LABELS) {
    return DEDUCTION_LABELS[key as Deduction];
  }
  if (key in FILING_TYPE_LABELS) {
    return FILING_TYPE_LABELS[key as FilingType];
  }
  if (key in HELP_PREFERENCE_LABELS) {
    return HELP_PREFERENCE_LABELS[key as HelpPreference];
  }
  return key;
}
