export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-white/40 bg-white/60 backdrop-blur-sm">
      <div className="container-page py-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-lg font-bold text-slate-900">TaxGuide AI</p>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600">
              General product guidance only. This app does not provide tax, legal, or financial advice.
            </p>
          </div>
          <div className="text-sm text-slate-500">
            <p className="font-medium text-slate-700">Submitted by Noman Shabbir</p>
            <p className="mt-1">For IT Officer Position</p>
            <p className="mt-2">© {new Date().getFullYear()} TaxGuide AI</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
