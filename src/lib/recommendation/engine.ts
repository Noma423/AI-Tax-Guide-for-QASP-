import { getProductById } from "@/lib/data/products";
import {
  labelDeduction,
  labelFilingType,
  labelHelpPreference,
  labelIncome,
} from "@/lib/recommendation/reasons";
import type {
  Confidence,
  Deduction,
  IncomeSource,
  QuestionnaireAnswers,
  RecommendationResult,
} from "@/lib/types";
import { DISCLAIMER } from "@/lib/types";

const PREMIER_INCOME: IncomeSource[] = [
  "investmentIncome",
  "capitalGains",
  "rentalIncome",
  "foreignIncome",
];

const DELUXE_DEDUCTIONS: Deduction[] = [
  "medicalExpenses",
  "donations",
  "employmentExpenses",
];

const SELF_EMPLOYED_DEDUCTIONS: Deduction[] = [
  "businessExpenses",
  "homeOfficeExpenses",
  "vehicleExpenses",
];

function hasSelfEmployedSignals(answers: QuestionnaireAnswers): boolean {
  if (answers.filingType === "freelancer") return true;
  if (answers.incomeSources.includes("freelanceIncome")) return true;
  if (answers.incomeSources.includes("gigWorkIncome")) return true;
  if (
    answers.filingType === "personal" &&
    answers.incomeSources.includes("businessRevenue")
  ) {
    return true;
  }
  return SELF_EMPLOYED_DEDUCTIONS.some((deduction) =>
    answers.deductions.includes(deduction),
  );
}

function hasPremierSignals(answers: QuestionnaireAnswers): boolean {
  return PREMIER_INCOME.some((income) => answers.incomeSources.includes(income));
}

function hasDeluxeSignals(answers: QuestionnaireAnswers): boolean {
  return DELUXE_DEDUCTIONS.some((deduction) =>
    answers.deductions.includes(deduction),
  );
}

function qualifiesForFree(answers: QuestionnaireAnswers): boolean {
  if (answers.filingType !== "personal") return false;
  if (answers.helpPreference === "expert-help" || answers.helpPreference === "expert-file") {
    return false;
  }
  if (hasSelfEmployedSignals(answers)) return false;
  if (hasPremierSignals(answers)) return false;
  if (hasDeluxeSignals(answers)) return false;

  const onlyBasicIncome =
    answers.incomeSources.length > 0 &&
    answers.incomeSources.every(
      (income) => income === "salaryIncome" || income === "studentIncome",
    );

  const noSpecialDeductions =
    answers.deductions.length === 0 ||
    (answers.deductions.length === 1 &&
      answers.deductions.includes("noSpecialDeductions"));

  return onlyBasicIncome && noSpecialDeductions;
}

function buildMatchedInputs(answers: QuestionnaireAnswers): string[] {
  const matched: string[] = [];

  if (answers.filingType) matched.push(answers.filingType);
  matched.push(...answers.incomeSources);
  matched.push(...answers.deductions.filter((d) => d !== "noSpecialDeductions"));
  if (answers.helpPreference) matched.push(answers.helpPreference);
  if (answers.companyRevenue) matched.push(`companyRevenue:${answers.companyRevenue}`);

  return matched;
}

function buildReasons(
  productId: string,
  answers: QuestionnaireAnswers,
): string[] {
  const reasons: string[] = [];

  if (answers.filingType) {
    reasons.push(`You selected ${labelFilingType(answers.filingType).toLowerCase()}.`);
  }

  answers.incomeSources.forEach((income) => {
    reasons.push(`You selected ${labelIncome(income).toLowerCase()}.`);
  });

  answers.deductions
    .filter((deduction) => deduction !== "noSpecialDeductions")
    .forEach((deduction) => {
      reasons.push(`You selected ${labelDeduction(deduction).toLowerCase()}.`);
    });

  if (answers.helpPreference) {
    reasons.push(
      `You selected ${labelHelpPreference(answers.helpPreference).toLowerCase()}.`,
    );
  }

  const product = getProductById(productId);
  if (product) {
    reasons.push(`${product.name} appears suitable based on the provided product rules.`);
  }

  return reasons;
}

function determineProductId(answers: QuestionnaireAnswers): {
  productId: string;
  confidence: Confidence;
} {
  // Rule 1: Incorporated company overrides all personal products
  if (answers.filingType === "incorporated") {
    if (answers.companyRevenue === "no") {
      return { productId: "nil-corporate-return", confidence: "high" };
    }
    return { productId: "business-corporate", confidence: "high" };
  }

  // Rule 2: Expert Full Service
  if (answers.helpPreference === "expert-file") {
    return { productId: "expert-full-service", confidence: "high" };
  }

  // Rule 3: Expert Assist
  if (answers.helpPreference === "expert-help") {
    return { productId: "expert-assist", confidence: "high" };
  }

  // Rule 4: Self-Employed
  if (hasSelfEmployedSignals(answers)) {
    return { productId: "self-employed", confidence: "high" };
  }

  // Rule 5: Premier
  if (hasPremierSignals(answers)) {
    return { productId: "premier", confidence: "high" };
  }

  // Rule 6: Deluxe
  if (hasDeluxeSignals(answers)) {
    return { productId: "deluxe", confidence: "high" };
  }

  // Rule 7: Free
  if (qualifiesForFree(answers)) {
    return { productId: "free", confidence: "high" };
  }

  // Fallback for incomplete or uncommon combinations
  if (answers.filingType === "personal") {
    return { productId: "deluxe", confidence: "medium" };
  }

  return { productId: "free", confidence: "low" };
}

function getOptionalUpgrade(
  productId: string,
  answers: QuestionnaireAnswers,
): RecommendationResult["optionalUpgrade"] | undefined {
  if (productId === "deluxe" && hasPremierSignals(answers)) {
    return {
      productId: "premier",
      productName: "Premier",
      reason:
        "Premier also supports investment, rental, and foreign income if your situation expands.",
    };
  }

  if (productId === "free" && hasDeluxeSignals(answers)) {
    return {
      productId: "deluxe",
      productName: "Deluxe",
      reason: "Deluxe supports common deductions such as medical expenses and donations.",
    };
  }

  if (productId === "self-employed" && answers.helpPreference === "self") {
    return {
      productId: "expert-assist",
      productName: "Expert Assist",
      reason: "Expert Assist adds live expert support while you file.",
    };
  }

  return undefined;
}

function getWarnings(
  productId: string,
  answers: QuestionnaireAnswers,
): string[] | undefined {
  const warnings: string[] = [];

  if (
    answers.filingType === "incorporated" &&
    !["business-corporate", "nil-corporate-return"].includes(productId)
  ) {
    warnings.push(
      "Incorporated company filings should use a corporate product instead of a personal plan.",
    );
  }

  if (hasSelfEmployedSignals(answers) && productId === "free") {
    warnings.push("Free does not support freelance or business-related income and expenses.");
  }

  if (hasPremierSignals(answers) && ["free", "deluxe"].includes(productId)) {
    warnings.push(
      "Your selected income sources may require investment or rental income support.",
    );
  }

  return warnings.length > 0 ? warnings : undefined;
}

export function recommendProduct(
  answers: QuestionnaireAnswers,
): RecommendationResult {
  const { productId, confidence } = determineProductId(answers);
  const product = getProductById(productId);

  if (!product) {
    throw new Error(`Unknown product id: ${productId}`);
  }

  return {
    recommendedProductId: product.id,
    recommendedProductName: product.name,
    price: product.price,
    confidence,
    reasons: buildReasons(productId, answers),
    matchedInputs: buildMatchedInputs(answers),
    optionalUpgrade: getOptionalUpgrade(productId, answers),
    warnings: getWarnings(productId, answers),
    disclaimer: DISCLAIMER,
  };
}
