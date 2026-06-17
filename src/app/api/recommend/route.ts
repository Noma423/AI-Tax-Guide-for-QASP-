import { NextResponse } from "next/server";
import { recommendProduct } from "@/lib/recommendation/engine";
import { validateQuestionnaire } from "@/lib/validation/questionnaire";
import type { QuestionnaireAnswers } from "@/lib/types";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as QuestionnaireAnswers;
    const validation = validateQuestionnaire(body);

    if (!validation.valid) {
      return NextResponse.json(
        { errors: validation.errors, warnings: validation.warnings },
        { status: 400 },
      );
    }

    const recommendation = recommendProduct(body);
    return NextResponse.json({
      recommendation,
      warnings: validation.warnings,
    });
  } catch {
    return NextResponse.json(
      { errors: ["Unable to process recommendation request."] },
      { status: 500 },
    );
  }
}
