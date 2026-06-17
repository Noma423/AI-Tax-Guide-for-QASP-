import Link from "next/link";
import { HeroAssistantChat } from "@/components/assistant/HeroAssistantChat";
import { ProductCard } from "@/components/product/ProductCard";
import { products } from "@/lib/data/products";

const faqs = [
  {
    question: "Do I need tax expertise to use this app?",
    answer:
      "No. The questionnaire and assistant provide product guidance based on configured rules only.",
  },
  {
    question: "Can this app file my return?",
    answer:
      "This is a product recommendation demo. It helps you choose a suitable fictional tax software plan.",
  },
  {
    question: "Is the AI assistant real tax advice?",
    answer:
      "No. The assistant is grounded in product data and includes safety disclaimers for every response.",
  },
];

export default function HomePage() {
  const previewProducts = products.slice(0, 4);

  return (
    <div>
      <section className="relative overflow-hidden border-b border-white/40">
        <div className="pointer-events-none absolute -left-20 top-10 h-72 w-72 rounded-full bg-indigo-300/20 blur-3xl" />
        <div className="pointer-events-none absolute -right-16 top-24 h-80 w-80 rounded-full bg-violet-300/20 blur-3xl" />

        <div className="container-page relative grid gap-10 py-16 lg:grid-cols-2 lg:items-center lg:py-20">
          <div>
            <span className="badge">AI-assisted product guidance</span>
            <h1 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Find the right tax software for your situation
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600">
              Compare plans, answer a short questionnaire, and chat with our AI assistant to get a
              recommendation backed by structured product rules.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/recommend" className="btn-primary">
                Find my product
              </Link>
              <Link href="/compare" className="btn-secondary">
                Compare products
              </Link>
            </div>
          </div>

          <HeroAssistantChat />
        </div>
      </section>

      <section className="container-page py-16">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="section-title">Product preview</h2>
            <p className="section-subtitle">A quick look at popular plans.</p>
          </div>
          <Link href="/products" className="text-sm font-semibold text-indigo-700 hover:underline">
            View all products →
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {previewProducts.map((product) => (
            <ProductCard key={product.id} product={product} compact />
          ))}
        </div>
      </section>

      <section className="border-t border-white/50 py-16">
        <div className="container-page">
          <h2 className="section-title">FAQ</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {faqs.map((faq) => (
              <article key={faq.question} className="card-glow">
                <h3 className="font-semibold text-slate-900">{faq.question}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
