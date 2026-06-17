import { WizardContainer } from "@/components/wizard/WizardContainer";

export default function RecommendPage() {
  return (
    <div className="container-page">
      <div className="mb-8">
        <span className="badge">Guided flow</span>
        <h1 className="section-title mt-3">Recommendation wizard</h1>
        <p className="section-subtitle">
          Answer a few questions to get a product recommendation with reasons and disclaimers.
        </p>
      </div>
      <WizardContainer />
    </div>
  );
}
