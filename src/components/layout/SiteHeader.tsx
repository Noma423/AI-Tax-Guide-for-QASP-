import Link from "next/link";

const navItems = [
  { href: "/products", label: "Products" },
  { href: "/compare", label: "Compare" },
  { href: "/recommend", label: "Find Product" },
  { href: "/assistant", label: "AI Chat" },
  { href: "/admin/products", label: "Admin" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/20 bg-white/70 shadow-sm shadow-slate-200/50 backdrop-blur-xl">
      <div className="container-page flex flex-col gap-3 py-3 sm:flex-row sm:items-center sm:justify-between">
        <Link href="/" className="group flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-sm font-bold text-white shadow-md shadow-indigo-500/25">
            TG
          </span>
          <div>
            <p className="text-base font-bold tracking-tight text-slate-900 group-hover:text-indigo-700">
              TaxGuide AI
            </p>
            <p className="hidden text-[11px] text-slate-500 sm:block">Smart product matching</p>
          </div>
        </Link>

        <nav className="flex flex-wrap items-center gap-1">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="nav-pill">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
