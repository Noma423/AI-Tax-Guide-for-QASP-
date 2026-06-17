"use client";

import { useMemo, useState } from "react";
import { RecommendationResultCard } from "@/components/wizard/RecommendationResult";
import { StepCompanyRevenue } from "@/components/wizard/StepCompanyRevenue";
import { StepDeductions } from "@/components/wizard/StepDeductions";
import { StepFilingType } from "@/components/wizard/StepFilingType";
import { StepHelpPreference } from "@/components/wizard/StepHelpPreference";
import { StepIncome } from "@/components/wizard/StepIncome";
import type {
  Deduction,
  IncomeSource,
  QuestionnaireAnswers,
  RecommendationResult,
} from "@/lib/types";
import { validateStep } from "@/lib/validation/questionnaire";

const initialAnswers: QuestionnaireAnswers = {
  filingType: null,
  incomeSources: [],
  deductions: [],
  helpPreference: null,
  companyRevenue: null,
};

const STORAGE_KEY = "tax-product-wizard";

function loadSavedAnswers(): QuestionnaireAnswers {
  if (typeof window === "undefined") return initialAnswers;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as QuestionnaireAnswers) : initialAnswers;
  } catch {
    return initialAnswers;
  }
}

export function WizardContainer() {
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState<QuestionnaireAnswers>(initialAnswers);
  const [errors, setErrors] = useState<string[]>([]);
  const [warnings, setWarnings] = useState<string[]>([]);
  const [result, setResult] = useState<RecommendationResult | null>(null);
  const [loading, setLoading] = useState(false);

  const totalSteps = useMemo(
    () => (answers.filingType === "incorporated" ? 5 : 4),
    [answers.filingType],
  );

  const progress = result ? 100 : Math.round((step / totalSteps) * 100);

  const persistAnswers = (next: QuestionnaireAnswers) => {
    setAnswers(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  };

  const toggleIncome = (value: IncomeSource) => {
    const next = answers.incomeSources.includes(value)
      ? answers.incomeSources.filter((item) => item !== value)
      : [...answers.incomeSources, value];
    persistAnswers({ ...answers, incomeSources: next });
  };

  const toggleDeduction = (value: Deduction) => {
    const next = answers.deductions.includes(value)
      ? answers.deductions.filter((item) => item !== value)
      : [...answers.deductions, value];
    persistAnswers({ ...answers, deductions: next });
  };

  const goNext = async () => {
    const validation = validateStep(step, answers);
    setErrors(validation.errors);
    setWarnings(validation.warnings);
    if (!validation.valid) return;

    if (step === 4 && answers.filingType !== "incorporated") {
      await submitRecommendation();
      return;
    }

    if (step === 5) {
      await submitRecommendation();
      return;
    }

    setStep((current) => current + 1);
  };

  const submitRecommendation = async () => {
    setLoading(true);
    setErrors([]);
    try {
      const response = await fetch("/api/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(answers),
      });
      const data = await response.json();
      if (!response.ok) {
        setErrors(data.errors ?? ["Unable to generate recommendation."]);
        return;
      }
      setWarnings(data.warnings ?? []);
      setResult(data.recommendation);
    } catch {
      setErrors(["Network error while generating recommendation."]);
    } finally {
      setLoading(false);
    }
  };

  const restart = () => {
    setStep(1);
    setAnswers(initialAnswers);
    setErrors([]);
    setWarnings([]);
    setResult(null);
    localStorage.removeItem(STORAGE_KEY);
  };

  const resumeSaved = () => {
    const saved = loadSavedAnswers();
    setAnswers(saved);
    setStep(1);
    setResult(null);
  };

  if (result) {
    return <RecommendationResultCard result={result} onRestart={restart} />;
  }

  return (
    <div className="card">
      <div className="mb-6">
        <div className="mb-2 flex items-center justify-between text-sm text-slate-500">
          <span>
            Step {step} of {totalSteps}
          </span>
          <span>{progress}%</span>
        </div>
        <div className="h-2 rounded-full bg-slate-100">
          <div
            className="h-2 rounded-full bg-brand-600 transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {step === 1 && (
        <StepFilingType
          value={answers.filingType}
          onChange={(filingType) => persistAnswers({ ...answers, filingType })}
        />
      )}
      {step === 2 && <StepIncome values={answers.incomeSources} onToggle={toggleIncome} />}
      {step === 3 && (
        <StepDeductions values={answers.deductions} onToggle={toggleDeduction} />
      )}
      {step === 4 && (
        <StepHelpPreference
          value={answers.helpPreference}
          onChange={(helpPreference) => persistAnswers({ ...answers, helpPreference })}
        />
      )}
      {step === 5 && answers.filingType === "incorporated" && (
        <StepCompanyRevenue
          value={answers.companyRevenue}
          onChange={(companyRevenue) => persistAnswers({ ...answers, companyRevenue })}
        />
      )}

      {errors.length > 0 && (
        <div className="mt-6 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
          <ul className="list-disc space-y-1 pl-5">
            {errors.map((error) => (
              <li key={error}>{error}</li>
            ))}
          </ul>
        </div>
      )}

      {warnings.length > 0 && (
        <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
          <ul className="list-disc space-y-1 pl-5">
            {warnings.map((warning) => (
              <li key={warning}>{warning}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-8 flex flex-wrap gap-3">
        <button
          type="button"
          className="btn-secondary"
          disabled={step === 1 || loading}
          onClick={() => setStep((current) => Math.max(1, current - 1))}
        >
          Back
        </button>
        <button type="button" className="btn-primary" disabled={loading} onClick={goNext}>
          {loading
            ? "Calculating..."
            : step === totalSteps || (step === 4 && answers.filingType !== "incorporated")
              ? "See recommendation"
              : "Next"}
        </button>
        <button type="button" className="btn-secondary" onClick={resumeSaved}>
          Resume saved answers
        </button>
      </div>
    </div>
  );
}
