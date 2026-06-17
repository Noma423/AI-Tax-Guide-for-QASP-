import { ComparisonTable } from "@/components/product/ComparisonTable";

export default function ComparePage() {
  return (
    <div className="container-page">
      <div className="mb-8">
        <span className="badge">Side by side</span>
        <h1 className="section-title mt-3">Compare products</h1>
        <p className="section-subtitle">
          Review pricing and feature support across all configured products.
        </p>
      </div>
      <ComparisonTable />
    </div>
  );
}
