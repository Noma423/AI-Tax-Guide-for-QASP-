"use client";

import { useEffect, useRef } from "react";
import type { ChatMessage } from "@/hooks/useAssistant";

type ChatPanelProps = {
  messages: ChatMessage[];
  question: string;
  setQuestion: (value: string) => void;
  loading: boolean;
  error: string | null;
  onSend: () => void;
  compact?: boolean;
  placeholder?: string;
};

export function ChatPanel({
  messages,
  question,
  setQuestion,
  loading,
  error,
  onSend,
  compact = false,
  placeholder = "Message TaxGuide AI...",
}: ChatPanelProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, loading]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSend();
  };

  return (
    <div className={`chat-panel ${compact ? "chat-panel-compact" : ""}`}>
      <div ref={scrollRef} className="chat-messages">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`chat-row ${message.role === "user" ? "chat-row-user" : "chat-row-assistant"}`}
          >
            {message.role === "assistant" && (
              <span className="chat-avatar">AI</span>
            )}
            <div
              className={`chat-bubble ${
                message.role === "user" ? "chat-bubble-user" : "chat-bubble-assistant"
              }`}
            >
              <p className="whitespace-pre-wrap">{message.content}</p>
              {message.recommendedProduct && (
                <p className="chat-product-tag">Suggested: {message.recommendedProduct}</p>
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="chat-row chat-row-assistant">
            <span className="chat-avatar">AI</span>
            <div className="chat-bubble chat-bubble-assistant">
              <p className="chat-typing">Typing...</p>
            </div>
          </div>
        )}
      </div>

      {error && <p className="chat-error">{error}</p>}

      <form onSubmit={handleSubmit} className="chat-input-row">
        <input
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          placeholder={placeholder}
          className="chat-input"
          disabled={loading}
        />
        <button type="submit" className="chat-send-btn" disabled={loading}>
          {loading ? "..." : "Send"}
        </button>
      </form>
    </div>
  );
}
