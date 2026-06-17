import { products, getProductById } from "@/lib/data/products";
import { recommendProduct } from "@/lib/recommendation/engine";
import {
  buildClarificationAnswer,
  buildGreetingAnswer,
  buildNaturalRecommendationAnswer,
  buildThanksAnswer,
  hasEnoughContext,
  isGreeting,
  isThanks,
} from "@/lib/assistant/conversation";
import {
  buildSafeRefusal,
  isRefundGuaranteeQuestion,
  isUnsafeQuestion,
} from "@/lib/assistant/safety";
import type {
  AssistantResponse,
  Confidence,
  Deduction,
  FilingType,
  HelpPreference,
  IncomeSource,
  QuestionnaireAnswers,
} from "@/lib/types";
import { ASSISTANT_DISCLAIMER } from "@/lib/types";

function includesAny(text: string, keywords: string[]): boolean {
  const lower = text.toLowerCase();
  return keywords.some((keyword) => lower.includes(keyword));
}

function parseQuestionToAnswers(question: string): QuestionnaireAnswers {
  const lower = question.toLowerCase();

  let filingType: FilingType | null = null;
  if (includesAny(lower, ["personal return", "personal tax", "my return"])) {
    filingType = "personal";
  } else if (
    includesAny(lower, [
      "incorporated",
      "incorporation",
      "corporate company",
      "company with no revenue",
      "nil return",
    ])
  ) {
    filingType = "incorporated";
  } else if (
    includesAny(lower, ["freelancer", "freelance", "self-employed", "gig", "contractor"])
  ) {
    filingType = "freelancer";
  }

  const incomeMap: Array<[IncomeSource, string[]]> = [
    ["salaryIncome", ["salary", "employed", "payroll"]],
    ["studentIncome", ["student"]],
    ["investmentIncome", ["investment", "stocks", "dividend"]],
    ["capitalGains", ["capital gain", "capital gains"]],
    ["rentalIncome", ["rental", "rent property"]],
    ["freelanceIncome", ["freelance", "freelancer"]],
    ["gigWorkIncome", ["gig", "uber", "delivery driver"]],
    ["businessRevenue", ["business revenue", "company revenue"]],
    ["foreignIncome", ["foreign income", "outside canada"]],
  ];

  const deductionMap: Array<[Deduction, string[]]> = [
    ["medicalExpenses", ["medical"]],
    ["donations", ["donation", "charity", "donating", "live on donations", "living on donations"]],
    ["employmentExpenses", ["employment expense", "work expense"]],
    ["homeOfficeExpenses", ["home office", "home-office"]],
    ["vehicleExpenses", ["vehicle", "car expense", "mileage"]],
    ["businessExpenses", ["business expense"]],
    ["noSpecialDeductions", ["no deduction", "no special deduction"]],
  ];

  const incomeSources = incomeMap
    .filter(([, keywords]) => includesAny(lower, keywords))
    .map(([income]) => income);

  const deductions = deductionMap
    .filter(([, keywords]) => includesAny(lower, keywords))
    .map(([deduction]) => deduction);

  let helpPreference: HelpPreference | null = null;
  if (
    includesAny(lower, [
      "file for me",
      "someone else to file",
      "expert to file",
      "prepare and file",
    ])
  ) {
    helpPreference = "expert-file";
  } else if (
    includesAny(lower, ["expert help", "expert while", "talk to expert", "expert assist"])
  ) {
    helpPreference = "expert-help";
  }

  let companyRevenue: QuestionnaireAnswers["companyRevenue"] = null;
  if (filingType === "incorporated") {
    if (includesAny(lower, ["no revenue", "nil", "zero revenue"])) {
      companyRevenue = "no";
    } else if (includesAny(lower, ["had revenue", "with revenue", "company revenue"])) {
      companyRevenue = "yes";
    }
  }

  return {
    filingType,
    incomeSources,
    deductions,
    helpPreference,
    companyRevenue,
  };
}

function compareProducts(question: string): AssistantResponse | null {
  const lower = question.toLowerCase();
  const selfEmployed = getProductById("self-employed");

  if (
    lower.includes("difference between premier and self-employed") ||
    (lower.includes("premier") && lower.includes("self-employed"))
  ) {
    return {
      answer:
        "Good question. Premier is best for investment, rental, capital gains, and foreign income on personal returns. Self-Employed is better for freelance or gig income and business-related expenses like home office and vehicle costs.",
      confidence: "high",
      reasons: [],
      disclaimer: ASSISTANT_DISCLAIMER,
    };
  }

  if (lower.includes("can i use free") && lower.includes("freelance")) {
    return {
      answer:
        "Probably not — Free doesn’t support freelance income or business expenses. Self-Employed would be the better fit for your situation.",
      recommendedProduct: selfEmployed?.name,
      confidence: "high",
      reasons: [],
      disclaimer: ASSISTANT_DISCLAIMER,
    };
  }

  if (lower.includes("can i use free") && includesAny(lower, ["donation", "medical"])) {
    return {
      answer:
        "Free won’t cover donations or medical expenses. Deluxe would be the better option for that.",
      recommendedProduct: "Deluxe",
      confidence: "high",
      reasons: [],
      disclaimer: ASSISTANT_DISCLAIMER,
    };
  }

  if (lower.includes("invent") || lower.includes("feature that")) {
    const mentioned = products.find((product) =>
      lower.includes(product.name.toLowerCase()),
    );
    return {
      answer:
        "I can only talk about features listed in our product configuration — I can’t invent capabilities that aren’t supported.",
      recommendedProduct: mentioned?.name,
      confidence: "medium",
      reasons: [],
      disclaimer: ASSISTANT_DISCLAIMER,
    };
  }

  if (lower.includes("what products") || lower.includes("list products")) {
    return {
      answer: `We offer: ${products.map((product) => product.name).join(", ")}. Tell me your situation and I’ll narrow it down for you.`,
      confidence: "high",
      reasons: [],
      disclaimer: ASSISTANT_DISCLAIMER,
    };
  }

  return null;
}

export function answerAssistantQuestion(question: string): AssistantResponse {
  const trimmed = question.trim();
  if (!trimmed) {
    return {
      answer: "Type a message and I’ll help you find the right product.",
      confidence: "low",
      reasons: [],
      disclaimer: ASSISTANT_DISCLAIMER,
    };
  }

  if (isRefundGuaranteeQuestion(trimmed) || isUnsafeQuestion(trimmed)) {
    return {
      answer: buildSafeRefusal(),
      confidence: "high",
      reasons: [],
      disclaimer: ASSISTANT_DISCLAIMER,
    };
  }

  if (isGreeting(trimmed)) {
    return {
      answer: buildGreetingAnswer(),
      confidence: "high",
      reasons: [],
      disclaimer: ASSISTANT_DISCLAIMER,
    };
  }

  if (isThanks(trimmed)) {
    return {
      answer: buildThanksAnswer(),
      confidence: "high",
      reasons: [],
      disclaimer: ASSISTANT_DISCLAIMER,
    };
  }

  const comparison = compareProducts(trimmed);
  if (comparison) return comparison;

  const parsedAnswers = parseQuestionToAnswers(trimmed);

  if (!hasEnoughContext(parsedAnswers)) {
    return {
      answer: buildClarificationAnswer(),
      confidence: "low",
      reasons: [],
      disclaimer: ASSISTANT_DISCLAIMER,
    };
  }

  const recommendation = recommendProduct(parsedAnswers);

  return {
    answer: buildNaturalRecommendationAnswer(
      recommendation.recommendedProductName,
      parsedAnswers,
    ),
    recommendedProduct: recommendation.recommendedProductName,
    confidence: recommendation.confidence,
    reasons: [],
    disclaimer: ASSISTANT_DISCLAIMER,
  };
}
