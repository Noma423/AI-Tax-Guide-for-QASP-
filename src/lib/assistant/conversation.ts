import type { QuestionnaireAnswers } from "@/lib/types";
import {
  labelDeduction,
  labelFilingType,
  labelHelpPreference,
  labelIncome,
} from "@/lib/recommendation/reasons";

export function isGreeting(text: string): boolean {
  const normalized = text.toLowerCase().trim();
  return /^(hi|hello|helo|hey|hola|yo|sup|good morning|good afternoon|good evening)[!.?\s]*$/i.test(
    normalized,
  );
}

export function isThanks(text: string): boolean {
  const normalized = text.toLowerCase().trim();
  return /^(thanks|thank you|thx|ty)[!.?\s]*$/i.test(normalized);
}

export function hasEnoughContext(answers: QuestionnaireAnswers): boolean {
  return (
    answers.filingType !== null ||
    answers.incomeSources.length > 0 ||
    answers.deductions.length > 0 ||
    answers.helpPreference !== null ||
    answers.companyRevenue !== null
  );
}

export function buildGreetingAnswer(): string {
  return "Hello! I’m here to help you choose the right tax software product. Tell me a bit about your situation — for example your income sources, deductions, or whether you’re filing personally, as self-employed, or for a company.";
}

export function buildThanksAnswer(): string {
  return "You’re welcome! If you want, share more about your tax situation and I can suggest the best product for you.";
}

export function buildClarificationAnswer(): string {
  return "I’d like to understand your situation a little better before recommending a product. Could you tell me about your income (salary, freelance, investments, rental), any deductions (donations, medical, home office), and how much filing help you want?";
}

export function describeDetectedContext(answers: QuestionnaireAnswers): string[] {
  const parts: string[] = [];

  if (answers.filingType) {
    parts.push(labelFilingType(answers.filingType).toLowerCase());
  }

  answers.incomeSources.forEach((income) => {
    parts.push(labelIncome(income).toLowerCase());
  });

  answers.deductions
    .filter((deduction) => deduction !== "noSpecialDeductions")
    .forEach((deduction) => {
      parts.push(labelDeduction(deduction).toLowerCase());
    });

  if (answers.helpPreference) {
    parts.push(labelHelpPreference(answers.helpPreference).toLowerCase());
  }

  return parts;
}

export function buildNaturalRecommendationAnswer(
  productName: string,
  answers: QuestionnaireAnswers,
): string {
  const context = describeDetectedContext(answers);

  if (context.length === 0) {
    return buildClarificationAnswer();
  }

  if (context.length === 1) {
    return `Thanks for sharing that. Based on what you mentioned — ${context[0]} — ${productName} looks like the best match from our product rules.`;
  }

  return `Thanks for sharing that. Based on what you mentioned — ${context.slice(0, 3).join(", ")} — ${productName} looks like the best match from our product rules.`;
}
