import { recommendProduct } from "./engine";
import type { QuestionnaireAnswers } from "@/lib/types";

type Scenario = {
  name: string;
  answers: QuestionnaireAnswers;
  expectedProductId: string;
};

const basePersonal: QuestionnaireAnswers = {
  filingType: "personal",
  incomeSources: [],
  deductions: [],
  helpPreference: "self",
  companyRevenue: null,
};

export const verificationScenarios: Scenario[] = [
  {
    name: "Salary only",
    answers: {
      ...basePersonal,
      incomeSources: ["salaryIncome"],
      deductions: ["noSpecialDeductions"],
    },
    expectedProductId: "free",
  },
  {
    name: "Salary + donations",
    answers: {
      ...basePersonal,
      incomeSources: ["salaryIncome"],
      deductions: ["donations"],
    },
    expectedProductId: "deluxe",
  },
  {
    name: "Investment income",
    answers: {
      ...basePersonal,
      incomeSources: ["investmentIncome"],
    },
    expectedProductId: "premier",
  },
  {
    name: "Rental income",
    answers: {
      ...basePersonal,
      incomeSources: ["rentalIncome"],
    },
    expectedProductId: "premier",
  },
  {
    name: "Freelance income",
    answers: {
      ...basePersonal,
      incomeSources: ["freelanceIncome"],
    },
    expectedProductId: "self-employed",
  },
  {
    name: "Home-office expenses",
    answers: {
      ...basePersonal,
      incomeSources: ["salaryIncome"],
      deductions: ["homeOfficeExpenses"],
    },
    expectedProductId: "self-employed",
  },
  {
    name: "Wants expert help",
    answers: {
      ...basePersonal,
      incomeSources: ["salaryIncome"],
      helpPreference: "expert-help",
    },
    expectedProductId: "expert-assist",
  },
  {
    name: "Wants expert to file",
    answers: {
      ...basePersonal,
      incomeSources: ["salaryIncome"],
      helpPreference: "expert-file",
    },
    expectedProductId: "expert-full-service",
  },
  {
    name: "Incorporated company with revenue",
    answers: {
      filingType: "incorporated",
      incomeSources: ["businessRevenue"],
      deductions: [],
      helpPreference: "self",
      companyRevenue: "yes",
    },
    expectedProductId: "business-corporate",
  },
  {
    name: "Incorporated company with no revenue",
    answers: {
      filingType: "incorporated",
      incomeSources: ["businessRevenue"],
      deductions: [],
      helpPreference: "self",
      companyRevenue: "no",
    },
    expectedProductId: "nil-corporate-return",
  },
];

export function runVerificationScenarios(): Array<{
  name: string;
  expected: string;
  actual: string;
  pass: boolean;
}> {
  return verificationScenarios.map((scenario) => {
    const result = recommendProduct(scenario.answers);
    return {
      name: scenario.name,
      expected: scenario.expectedProductId,
      actual: result.recommendedProductId,
      pass: result.recommendedProductId === scenario.expectedProductId,
    };
  });
}
