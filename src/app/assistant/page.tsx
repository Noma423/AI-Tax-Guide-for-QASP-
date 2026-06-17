import { AssistantChat } from "@/components/assistant/AssistantChat";

export default function AssistantPage() {
  return (
    <div className="container-page">
      <div className="mb-8">
        <span className="badge">AI Assistant</span>
        <h1 className="section-title mt-3">Full assistant workspace</h1>
        <p className="section-subtitle">
          Ask product-selection questions grounded in configured product rules and safety guardrails.
        </p>
      </div>
      <AssistantChat />
    </div>
  );
}
