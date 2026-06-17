import type { RecommendationResult } from "@/lib/types";
import { inputLabel } from "@/lib/recommendation/reasons";

type RecommendationResultProps = {
  result: RecommendationResult;
  onRestart: () => void;
};

export function RecommendationResultCard({
  result,
  onRestart,
}: RecommendationResultProps) {
  return (
    <section className="card space-y-6">
      <div>
        <p className="text-sm font-medium uppercase tracking-wide text-brand-600">
          Recommended product
        </p>
        <h2 className="mt-2 text-3xl font-bold text-slate-900">
          {result.recommendedProductName}
        </h2>
        <p className="mt-2 text-lg text-slate-600">CAD ${result.price}</p>
        <p className="mt-2 inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase text-slate-700">
          Confidence: {result.confidence}
        </p>
      </div>

      <div>
        <h3 className="font-semibold text-slate-900">Why this product</h3>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-600">
          {result.reasons.map((reason) => (
            <li key={reason}>{reason}</li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="font-semibold text-slate-900">Matched answers</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {result.matchedInputs.map((input) => (
            <span
              key={input}
              className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700"
            >
              {inputLabel(input)}
            </span>
          ))}
        </div>
      </div>

      {result.optionalUpgrade && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
          <h3 className="font-semibold text-amber-900">Optional upgrade</h3>
          <p className="mt-2 text-sm text-amber-800">
            <strong>{result.optionalUpgrade.productName}</strong> —{" "}
            {result.optionalUpgrade.reason}
          </p>
        </div>
      )}

      {result.warnings && result.warnings.length > 0 && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-4">
          <h3 className="font-semibold text-rose-900">Warnings</h3>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-rose-800">
            {result.warnings.map((warning) => (
              <li key={warning}>{warning}</li>
            ))}
          </ul>
        </div>
      )}

      <p className="text-sm text-slate-500">{result.disclaimer}</p>

      <button type="button" onClick={onRestart} className="btn-secondary">
        Restart questionnaire
      </button>
    </section>
  );
}
