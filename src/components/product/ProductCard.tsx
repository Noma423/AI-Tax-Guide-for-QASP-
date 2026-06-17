import Link from "next/link";
import type { Product } from "@/lib/types";
import { getSupportedFeatures } from "@/lib/data/products";

type ProductCardProps = {
  product: Product;
  compact?: boolean;
};

export function ProductCard({ product, compact = false }: ProductCardProps) {
  const supported = getSupportedFeatures(product).slice(0, compact ? 4 : 6);

  return (
    <article className="card-glow group flex h-full flex-col">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-semibold text-slate-900 transition group-hover:text-indigo-700">
            {product.name}
          </h3>
          <p className="mt-1 text-sm text-slate-500">{product.description}</p>
        </div>
        <p className="rounded-full bg-gradient-to-r from-indigo-50 to-violet-50 px-3 py-1 text-sm font-bold text-indigo-700 ring-1 ring-indigo-100">
          {product.currency} ${product.price}
        </p>
      </div>

      <div className="mt-4">
        <p className="text-sm font-medium text-slate-700">Best for</p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600">
          {product.bestFor.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="mt-4 flex-1">
        <p className="text-sm font-medium text-slate-700">Key supported features</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {supported.map((feature) => (
            <span
              key={feature}
              className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 ring-1 ring-emerald-100"
            >
              {feature}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6">
        <Link href="/recommend" className="btn-primary w-full sm:w-auto">
          Find if this fits me
        </Link>
      </div>
    </article>
  );
}
