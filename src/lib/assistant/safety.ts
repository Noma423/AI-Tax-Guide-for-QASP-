const UNSAFE_PATTERNS = [
  /guarantee(?:d)?\s+(?:a\s+)?refund/i,
  /definitely\s+qualify/i,
  /tax\s+authority\s+will\s+accept/i,
  /legal\s+advice/i,
  /professional\s+tax\s+advice/i,
  /you\s+must\s+use/i,
  /will\s+you\s+get\s+a\s+refund/i,
  /guarantee/i,
];

const REFUND_QUESTION_PATTERNS = [
  /guarantee.*refund/i,
  /will i get a refund/i,
  /get a refund/i,
];

export function isUnsafeQuestion(question: string): boolean {
  return UNSAFE_PATTERNS.some((pattern) => pattern.test(question));
}

export function isRefundGuaranteeQuestion(question: string): boolean {
  return REFUND_QUESTION_PATTERNS.some((pattern) => pattern.test(question));
}

export function buildSafeRefusal(): string {
  return "I cannot guarantee refunds or tax outcomes. I can only provide general product guidance based on the product rules.";
}
