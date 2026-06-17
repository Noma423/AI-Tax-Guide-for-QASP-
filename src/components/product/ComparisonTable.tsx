import { products } from "@/lib/data/products";
import type { Product } from "@/lib/types";

type ComparisonRow = {
  label: string;
  key: keyof Product["supports"] | "price";
};

const rows: ComparisonRow[] = [
  { label: "Price (CAD)", key: "price" },
  { label: "Salary income", key: "salaryIncome" },
  { label: "Donations", key: "donations" },
  { label: "Medical expenses", key: "medicalExpenses" },
  { label: "Investment income", key: "investmentIncome" },
  { label: "Rental income", key: "rentalIncome" },
  { label: "Freelance income", key: "freelanceIncome" },
  { label: "Business expenses", key: "businessExpenses" },
  { label: "Expert help", key: "expertHelp" },
  { label: "Full service", key: "fullService" },
  { label: "Corporate filing", key: "corporateFiling" },
  { label: "Nil return", key: "nilCorporateReturn" },
];

function renderCell(product: Product, key: ComparisonRow["key"]) {
  if (key === "price") {
    return `$${product.price}`;
  }
  return product.supports[key] ? "Yes" : "No";
}

export function ComparisonTable() {
  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
      <table className="min-w-full text-left text-sm">
        <thead className="bg-slate-50 text-slate-700">
          <tr>
            <th className="sticky left-0 z-10 bg-slate-50 px-4 py-3 font-semibold">Feature</th>
            {products.map((product) => (
              <th key={product.id} className="px-4 py-3 font-semibold whitespace-nowrap">
                {product.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label} className="border-t border-slate-100">
              <th className="sticky left-0 z-10 bg-white px-4 py-3 font-medium text-slate-700">
                {row.label}
              </th>
              {products.map((product) => (
                <td key={`${product.id}-${row.label}`} className="px-4 py-3 text-slate-600">
                  {renderCell(product, row.key)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
