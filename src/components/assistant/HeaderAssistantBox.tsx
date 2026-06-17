"use client";

import Link from "next/link";
import { useState } from "react";
import { ChatPanel } from "@/components/assistant/ChatPanel";
import { useAssistant } from "@/hooks/useAssistant";

export function HeaderAssistantBox() {
  const [open, setOpen] = useState(false);
  const { question, setQuestion, messages, loading, error, setError, ask } = useAssistant();

  return (
    <div className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="assistant-box-inner flex items-center gap-2 text-left"
      >
        <span className="assistant-pulse flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600 text-xs font-bold text-white">
          AI
        </span>
        <div>
          <p className="text-xs font-semibold text-slate-800">Tax Assistant</p>
          <p className="text-[10px] text-slate-500">{open ? "Tap to close" : "Open chat"}</p>
        </div>
      </button>

      {open && (
        <div className="assistant-dropdown p-0">
          <div className="border-b border-slate-100 px-3 py-2">
            <p className="text-xs font-semibold text-slate-800">Quick chat</p>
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
            compact
            placeholder="Ask me anything..."
          />
          <div className="border-t border-slate-100 px-3 py-2">
            <Link href="/assistant" className="text-[10px] font-semibold text-indigo-600 hover:underline">
              Open full chat →
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
