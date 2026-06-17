import type { QuestionnaireAnswers, ValidationResult } from "@/lib/types";

export function validateQuestionnaire(
  answers: QuestionnaireAnswers,
): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (!answers.filingType) {
    errors.push("Filing type is required.");
  }

  if (answers.incomeSources.length === 0) {
    errors.push("At least one income source is required.");
  }

  if (!answers.helpPreference) {
    errors.push("Help preference is required.");
  }

  if (answers.filingType === "incorporated" && !answers.companyRevenue) {
    errors.push("Company revenue answer is required for incorporated companies.");
  }

  const hasNoSpecial = answers.deductions.includes("noSpecialDeductions");
  const hasOtherDeductions = answers.deductions.some(
    (deduction) => deduction !== "noSpecialDeductions",
  );

  if (hasNoSpecial && hasOtherDeductions) {
    errors.push(
      'You cannot select "No special deductions" together with other deduction options.',
    );
  }

  if (
    answers.filingType === "incorporated" &&
    answers.incomeSources.some((income) =>
      ["salaryIncome", "studentIncome", "freelanceIncome"].includes(income),
    )
  ) {
    warnings.push(
      "Personal income selections were provided for an incorporated company filing.",
    );
  }

  if (
    answers.filingType === "personal" &&
    answers.incomeSources.includes("businessRevenue")
  ) {
    warnings.push(
      "Business revenue on a personal return may indicate a self-employed filing type.",
    );
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
  };
}

export function validateStep(
  step: number,
  answers: QuestionnaireAnswers,
): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  switch (step) {
    case 1:
      if (!answers.filingType) errors.push("Please select a filing type.");
      break;
    case 2:
      if (answers.incomeSources.length === 0) {
        errors.push("Please select at least one income source.");
      }
      break;
    case 3: {
      const hasNoSpecial = answers.deductions.includes("noSpecialDeductions");
      const hasOtherDeductions = answers.deductions.some(
        (deduction) => deduction !== "noSpecialDeductions",
      );
      if (hasNoSpecial && hasOtherDeductions) {
        errors.push(
          'Remove "No special deductions" or deselect the other deduction options.',
        );
      }
      break;
    }
    case 4:
      if (!answers.helpPreference) errors.push("Please select a help preference.");
      break;
    case 5:
      if (answers.filingType === "incorporated" && !answers.companyRevenue) {
        errors.push("Please indicate whether the company had revenue.");
      }
      break;
    default:
      break;
  }

  return { valid: errors.length === 0, errors, warnings };
}
