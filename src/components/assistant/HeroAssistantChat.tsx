"use client";

import Link from "next/link";
import { ChatPanel } from "@/components/assistant/ChatPanel";
import { useAssistant } from "@/hooks/useAssistant";

export function HeroAssistantChat() {
  const { question, setQuestion, messages, loading, error, setError, ask } = useAssistant();

  return (
    <div className="hero-chat-box">
      <div className="hero-chat-header">
        <div className="flex items-center gap-3">
          <span className="hero-chat-avatar">AI</span>
          <div>
            <p className="text-sm font-semibold text-slate-900">TaxGuide Assistant</p>
            <p className="text-xs text-emerald-600">Online · ready to help</p>
          </div>
        </div>
        <Link href="/assistant" className="text-xs font-medium text-indigo-600 hover:underline">
          Expand
        </Link>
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
        placeholder="Ask about income, deductions, products..."
      />
    </div>
  );
}
