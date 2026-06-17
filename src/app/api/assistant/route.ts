import { NextResponse } from "next/server";
import { answerWithOpenAIIntent } from "@/lib/assistant/openaiIntent";
import { answerAssistantQuestion } from "@/lib/assistant/simulatedAssistant";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { question?: string };
    const question = body.question ?? "";

    let response = answerAssistantQuestion(question);
    if (process.env.OPENAI_API_KEY) {
      try {
        response = await answerWithOpenAIIntent(question);
      } catch {
        // Keep simulated assistant as safe fallback when external AI fails.
        response = answerAssistantQuestion(question);
      }
    }

    return NextResponse.json(response);
  } catch {
    return NextResponse.json(
      {
        answer: "I could not process that question right now.",
        confidence: "low",
        reasons: [],
        disclaimer:
          "This is general product guidance only and is not tax, legal, or financial advice.",
      },
      { status: 500 },
    );
  }
}
