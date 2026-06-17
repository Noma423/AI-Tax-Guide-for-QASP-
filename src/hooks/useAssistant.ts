"use client";

import { useEffect, useRef, useState } from "react";

export type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  recommendedProduct?: string;
};

const WELCOME_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  content:
    "Hi! I’m your TaxGuide assistant. Ask me anything about which tax software product fits your situation — income, deductions, filing type, or how much help you need.",
};

function createId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function useAssistant() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const initialized = useRef(false);

  useEffect(() => {
    initialized.current = true;
  }, []);

  const ask = async (value?: string) => {
    const prompt = (value ?? question).trim();
    if (!prompt) {
      setError("Type a message to continue the conversation.");
      return null;
    }

    const userMessage: ChatMessage = {
      id: createId(),
      role: "user",
      content: prompt,
    };

    setMessages((current) => [...current, userMessage]);
    setQuestion("");
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: prompt }),
      });

      let data: { answer?: string; recommendedProduct?: string };
      try {
        data = (await response.json()) as { answer?: string; recommendedProduct?: string };
      } catch {
        throw new Error("Invalid assistant response.");
      }

      if (!response.ok) {
        throw new Error(data.answer || `Request failed (${response.status}).`);
      }

      if (!data.answer) {
        throw new Error("Empty assistant answer.");
      }

      const assistantMessage: ChatMessage = {
        id: createId(),
        role: "assistant",
        content: data.answer,
        recommendedProduct: data.recommendedProduct,
      };

      setMessages((current) => [...current, assistantMessage]);
      return assistantMessage;
    } catch (requestError) {
      const message =
        requestError instanceof Error
          ? requestError.message
          : "Unable to reach the assistant.";
      setError(message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const lastAssistantMessage = [...messages].reverse().find((m) => m.role === "assistant") ?? null;

  return {
    question,
    setQuestion,
    messages,
    loading,
    error,
    setError,
    ask,
    lastAssistantMessage,
  };
}
