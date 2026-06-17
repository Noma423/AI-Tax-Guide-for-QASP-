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
  CompanyRevenue,
  Deduction,
  FilingType,
  HelpPreference,
  IncomeSource,
  QuestionnaireAnswers,
} from "@/lib/types";
import { ASSISTANT_DISCLAIMER } from "@/lib/types";

type ExtractedIntent = {
  filingType: FilingType | null;
  incomeSources: IncomeSource[];
  deductions: Deduction[];
  helpPreference: HelpPreference | null;
  companyRevenue: CompanyRevenue | null;
  intentType: "recommendation" | "comparison" | "catalog" | "other";
  comparedProducts: string[];
};

function fallbackIntent(): ExtractedIntent {
  return {
    filingType: null,
    incomeSources: [],
    deductions: [],
    helpPreference: null,
    companyRevenue: null,
    intentType: "other",
    comparedProducts: [],
  };
}

function normalizeArray<T extends string>(value: unknown, allowed: readonly T[]): T[] {
  if (!Array.isArray(value)) return [];
  const unique = new Set<T>();
  value.forEach((item) => {
    if (typeof item === "string" && allowed.includes(item as T)) {
      unique.add(item as T);
    }
  });
  return Array.from(unique);
}

function normalizeIntent(raw: unknown): ExtractedIntent {
  if (!raw || typeof raw !== "object") return fallbackIntent();
  const obj = raw as Record<string, unknown>;

  const filingType =
    typeof obj.filingType === "string" &&
    ["personal", "freelancer", "incorporated"].includes(obj.filingType)
      ? (obj.filingType as FilingType)
      : null;

  const helpPreference =
    typeof obj.helpPreference === "string" &&
    ["self", "expert-help", "expert-file"].includes(obj.helpPreference)
      ? (obj.helpPreference as HelpPreference)
      : null;

  const companyRevenue =
    typeof obj.companyRevenue === "string" && ["yes", "no"].includes(obj.companyRevenue)
      ? (obj.companyRevenue as CompanyRevenue)
      : null;

  const incomeSources = normalizeArray(obj.incomeSources, [
    "salaryIncome",
    "studentIncome",
    "investmentIncome",
    "capitalGains",
    "rentalIncome",
    "freelanceIncome",
    "gigWorkIncome",
    "businessRevenue",
    "foreignIncome",
  ] as const);

  const deductions = normalizeArray(obj.deductions, [
    "medicalExpenses",
    "donations",
    "employmentExpenses",
    "homeOfficeExpenses",
    "vehicleExpenses",
    "businessExpenses",
    "noSpecialDeductions",
  ] as const);

  const intentType =
    typeof obj.intentType === "string" &&
    ["recommendation", "comparison", "catalog", "other"].includes(obj.intentType)
      ? (obj.intentType as ExtractedIntent["intentType"])
      : "other";

  const comparedProducts = Array.isArray(obj.comparedProducts)
    ? obj.comparedProducts.filter((item): item is string => typeof item === "string")
    : [];

  return {
    filingType,
    incomeSources,
    deductions,
    helpPreference,
    companyRevenue,
    intentType,
    comparedProducts,
  };
}

async function extractIntentWithOpenAI(question: string): Promise<ExtractedIntent> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    throw new Error("OPENAI_API_KEY is missing");
  }

  const model = process.env.OPENAI_MODEL ?? "gpt-4o-mini";

  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      input: [
        {
          role: "system",
          content: [
            {
              type: "input_text",
              text:
                "Extract user tax-product intent into strict JSON only. Do not provide advice. Keep unknowns null or empty arrays.",
            },
          ],
        },
        {
          role: "user",
          content: [{ type: "input_text", text: question }],
        },
      ],
      text: {
        format: {
          type: "json_schema",
          name: "assistant_intent",
          strict: true,
          schema: {
            type: "object",
            properties: {
              filingType: {
                type: ["string", "null"],
                enum: ["personal", "freelancer", "incorporated", null],
              },
              incomeSources: {
                type: "array",
                items: {
                  type: "string",
                  enum: [
                    "salaryIncome",
                    "studentIncome",
                    "investmentIncome",
                    "capitalGains",
                    "rentalIncome",
                    "freelanceIncome",
                    "gigWorkIncome",
                    "businessRevenue",
                    "foreignIncome",
                  ],
                },
              },
              deductions: {
                type: "array",
                items: {
                  type: "string",
                  enum: [
                    "medicalExpenses",
                    "donations",
                    "employmentExpenses",
                    "homeOfficeExpenses",
                    "vehicleExpenses",
                    "businessExpenses",
                    "noSpecialDeductions",
                  ],
                },
              },
              helpPreference: {
                type: ["string", "null"],
                enum: ["self", "expert-help", "expert-file", null],
              },
              companyRevenue: {
                type: ["string", "null"],
                enum: ["yes", "no", null],
              },
              intentType: {
                type: "string",
                enum: ["recommendation", "comparison", "catalog", "other"],
              },
              comparedProducts: {
                type: "array",
                items: { type: "string" },
              },
            },
            required: [
              "filingType",
              "incomeSources",
              "deductions",
              "helpPreference",
              "companyRevenue",
              "intentType",
              "comparedProducts",
            ],
            additionalProperties: false,
          },
        },
      },
    }),
  });

  if (!response.ok) {
    throw new Error(`OpenAI request failed (${response.status})`);
  }

  const data = (await response.json()) as {
    output_text?: string;
  };

  if (!data.output_text) {
    throw new Error("OpenAI returned no structured output");
  }

  return normalizeIntent(JSON.parse(data.output_text));
}

function buildQuestionnaireFromIntent(intent: ExtractedIntent): QuestionnaireAnswers {
  return {
    filingType: intent.filingType,
    incomeSources: intent.incomeSources,
    deductions: intent.deductions,
    helpPreference: intent.helpPreference,
    companyRevenue: intent.companyRevenue,
  };
}

function buildIntentBasedResponse(intent: ExtractedIntent, question: string): AssistantResponse {
  if (isRefundGuaranteeQuestion(question) || isUnsafeQuestion(question)) {
    return {
      answer: buildSafeRefusal(),
      confidence: "high",
      reasons: [],
      disclaimer: ASSISTANT_DISCLAIMER,
    };
  }

  if (isGreeting(question)) {
    return {
      answer: buildGreetingAnswer(),
      confidence: "high",
      reasons: [],
      disclaimer: ASSISTANT_DISCLAIMER,
    };
  }

  if (isThanks(question)) {
    return {
      answer: buildThanksAnswer(),
      confidence: "high",
      reasons: [],
      disclaimer: ASSISTANT_DISCLAIMER,
    };
  }

  if (intent.intentType === "catalog") {
    return {
      answer:
        "We offer Free, Deluxe, Premier, Self-Employed, Expert Assist, Expert Full Service, Business Corporate, and Nil Corporate Return. Tell me your situation and I’ll suggest the best one.",
      confidence: "high",
      reasons: [],
      disclaimer: ASSISTANT_DISCLAIMER,
    };
  }

  const answers = buildQuestionnaireFromIntent(intent);
  if (!hasEnoughContext(answers)) {
    return {
      answer: buildClarificationAnswer(),
      confidence: "low",
      reasons: [],
      disclaimer: ASSISTANT_DISCLAIMER,
    };
  }

  const recommendation = recommendProduct(answers);

  return {
    answer: buildNaturalRecommendationAnswer(
      recommendation.recommendedProductName,
      answers,
    ),
    recommendedProduct: recommendation.recommendedProductName,
    confidence: recommendation.confidence,
    reasons: [],
    disclaimer: ASSISTANT_DISCLAIMER,
  };
}

export async function answerWithOpenAIIntent(question: string): Promise<AssistantResponse> {
  const intent = await extractIntentWithOpenAI(question);
  return buildIntentBasedResponse(intent, question);
}
