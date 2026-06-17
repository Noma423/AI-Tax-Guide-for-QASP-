"use client";

import { ChatPanel } from "@/components/assistant/ChatPanel";
import { useAssistant } from "@/hooks/useAssistant";

const exampleQuestions = [
  "I have salary income and donations",
  "I am a freelancer with home-office expenses",
  "I own an incorporated company with no revenue",
  "What is the difference between Premier and Self-Employed?",
];

export function AssistantChat() {
  const { question, setQuestion, messages, loading, error, setError, ask } = useAssistant();

  return (
    <div className="space-y-4">
      <div className="card-glow overflow-hidden p-0">
        <div className="border-b border-slate-100 px-5 py-4">
          <h2 className="text-lg font-semibold text-slate-900">TaxGuide AI Chat</h2>
          <p className="text-sm text-slate-500">Ask naturally — I’ll guide you to the right product.</p>
        </div>
        <ChatPanel
          messages={messages}
          question={question}
          setQuestion={(value) => {
            setQuestion(value);
            if (error) setError(null);
          }}
          loading={loading}
          error={error}
          onSend={() => void ask()}
        />
      </div>

      <div className="card-glow">
        <h3 className="text-sm font-semibold text-slate-700">Try asking</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {exampleQuestions.map((example) => (
            <button
              key={example}
              type="button"
              className="rounded-full border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50 disabled:opacity-60"
              disabled={loading}
              onClick={() => void ask(example)}
            >
              {example}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
