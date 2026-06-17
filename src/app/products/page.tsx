"use client";

import { useMemo, useState } from "react";
import { ProductCard } from "@/components/product/ProductCard";
import { products } from "@/lib/data/products";
import type { ProductType } from "@/lib/types";

export default function ProductsPage() {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<ProductType | "all">("all");
  const [sort, setSort] = useState<"asc" | "desc">("asc");

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();

    return [...products]
      .filter((product) => typeFilter === "all" || product.productType === typeFilter)
      .filter((product) => {
        if (!query) return true;
        const haystack = [
          product.name,
          product.description,
          ...product.bestFor,
          JSON.stringify(product.supports),
        ]
          .join(" ")
          .toLowerCase();
        return haystack.includes(query);
      })
      .sort((a, b) => (sort === "asc" ? a.price - b.price : b.price - a.price));
  }, [search, sort, typeFilter]);

  return (
    <div className="container-page">
      <div className="mb-8">
        <span className="badge">Catalog</span>
        <h1 className="section-title mt-3">Products</h1>
        <p className="section-subtitle">
          Browse all fictional tax software products from structured configuration data.
        </p>
      </div>

      <div className="card-glow mb-8 grid gap-4 md:grid-cols-3">
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search by feature or product..."
          className="input-modern px-4 py-3"
        />
        <select
          value={typeFilter}
          onChange={(event) => setTypeFilter(event.target.value as ProductType | "all")}
          className="rounded-xl border border-slate-300 px-4 py-3 text-sm"
        >
          <option value="all">All product types</option>
          <option value="personal">Personal</option>
          <option value="self-employed">Self-employed</option>
          <option value="expert">Expert</option>
          <option value="corporate">Corporate</option>
        </select>
        <select
          value={sort}
          onChange={(event) => setSort(event.target.value as "asc" | "desc")}
          className="rounded-xl border border-slate-300 px-4 py-3 text-sm"
        >
          <option value="asc">Sort by price: low to high</option>
          <option value="desc">Sort by price: high to low</option>
        </select>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
