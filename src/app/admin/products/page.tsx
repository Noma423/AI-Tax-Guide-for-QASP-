"use client";

import { useMemo, useState } from "react";
import {
  getSupportedFeatures,
  getUnsupportedFeatures,
  products,
} from "@/lib/data/products";

export default function AdminProductsPage() {
  const [exportMessage, setExportMessage] = useState("");

  const configSummary = useMemo(
    () =>
      products.map((product) => ({
        id: product.id,
        name: product.name,
        price: product.price,
        bestFor: product.bestFor,
        supported: getSupportedFeatures(product),
        unsupported: getUnsupportedFeatures(product),
      })),
    [],
  );

  const exportJson = async () => {
    const blob = new Blob([JSON.stringify(products, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "products-config.json";
    anchor.click();
    URL.revokeObjectURL(url);
    setExportMessage("Product configuration exported as JSON.");
  };

  return (
    <div className="container-page">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Admin product configuration</h1>
          <p className="mt-2 text-slate-600">
            Read-only view of structured product data used across the application.
          </p>
        </div>
        <button type="button" className="btn-secondary" onClick={exportJson}>
          Export JSON
        </button>
      </div>

      {exportMessage && (
        <p className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          {exportMessage}
        </p>
      )}

      <div className="space-y-6">
        {configSummary.map((product) => (
          <article key={product.id} className="card">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  {product.id}
                </p>
                <h2 className="mt-1 text-2xl font-semibold text-slate-900">{product.name}</h2>
              </div>
              <p className="rounded-full bg-brand-50 px-3 py-1 text-sm font-semibold text-brand-700">
                CAD ${product.price}
              </p>
            </div>

            <div className="mt-4">
              <h3 className="font-medium text-slate-800">Best for</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600">
                {product.bestFor.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <div>
                <h3 className="font-medium text-emerald-800">Supported features</h3>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600">
                  {product.supported.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-medium text-rose-800">Unsupported features</h3>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600">
                  {product.unsupported.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
