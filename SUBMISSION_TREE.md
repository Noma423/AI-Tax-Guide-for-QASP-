# Tax Product App — Zip-Ready Submission Tree

Project root: `tax-product-app/`

## Included files (submit these)

```
tax-product-app/
├── README.md
├── package.json
├── package-lock.json
├── tsconfig.json
├── next.config.ts
├── tailwind.config.ts
├── postcss.config.mjs
├── .eslintrc.json
├── .gitignore
├── next-env.d.ts
└── src/
    ├── app/
    │   ├── globals.css
    │   ├── layout.tsx
    │   ├── page.tsx                          # Landing page (/)
    │   ├── products/
    │   │   └── page.tsx                      # Products page (/products)
    │   ├── compare/
    │   │   └── page.tsx                      # Compare page (/compare)
    │   ├── recommend/
    │   │   └── page.tsx                      # Wizard page (/recommend)
    │   ├── assistant/
    │   │   └── page.tsx                      # AI assistant (/assistant)
    │   ├── admin/
    │   │   └── products/
    │   │       └── page.tsx                  # Admin config (/admin/products)
    │   └── api/
    │       ├── products/
    │       │   └── route.ts                  # GET /api/products
    │       ├── recommend/
    │       │   └── route.ts                  # POST /api/recommend
    │       └── assistant/
    │           └── route.ts                  # POST /api/assistant
    ├── components/
    │   ├── layout/
    │   │   ├── SiteHeader.tsx
    │   │   └── SiteFooter.tsx
    │   ├── product/
    │   │   ├── ProductCard.tsx
    │   │   └── ComparisonTable.tsx
    │   ├── wizard/
    │   │   ├── WizardContainer.tsx
    │   │   ├── StepFilingType.tsx
    │   │   ├── StepIncome.tsx
    │   │   ├── StepDeductions.tsx
    │   │   ├── StepHelpPreference.tsx
    │   │   ├── StepCompanyRevenue.tsx
    │   │   └── RecommendationResult.tsx
    │   └── assistant/
    │       └── AssistantChat.tsx
    └── lib/
        ├── types.ts
        ├── data/
        │   └── products.ts
        ├── recommendation/
        │   ├── engine.ts
        │   ├── reasons.ts
        │   └── scenarios.ts
        ├── validation/
        │   └── questionnaire.ts
        └── assistant/
            ├── simulatedAssistant.ts
            ├── openaiIntent.ts
            └── safety.ts
```

## Exclude from zip

- `node_modules/`
- `.next/`
- `.git/`
- `.env.local` (secrets)

## Required pages checklist

| Route | File |
| --- | --- |
| `/` | `src/app/page.tsx` |
| `/products` | `src/app/products/page.tsx` |
| `/compare` | `src/app/compare/page.tsx` |
| `/recommend` | `src/app/recommend/page.tsx` |
| `/assistant` | `src/app/assistant/page.tsx` |
| `/admin/products` | `src/app/admin/products/page.tsx` |

## API checklist

| Endpoint | File |
| --- | --- |
| `GET /api/products` | `src/app/api/products/route.ts` |
| `POST /api/recommend` | `src/app/api/recommend/route.ts` |
| `POST /api/assistant` | `src/app/api/assistant/route.ts` |

## Create zip (PowerShell)

```powershell
cd C:\Users\Administrator\Projects
$out = "tax-product-app-submission"
if (Test-Path $out) { Remove-Item $out -Recurse -Force }
New-Item -ItemType Directory -Path $out | Out-Null

$rootFiles = @(
  "package.json","package-lock.json","tsconfig.json","next.config.ts",
  "tailwind.config.ts","postcss.config.mjs",".eslintrc.json",".gitignore",
  "README.md","next-env.d.ts","SUBMISSION_TREE.md"
)
foreach ($f in $rootFiles) {
  Copy-Item "tax-product-app\$f" "$out\$f" -ErrorAction SilentlyContinue
}
Copy-Item "tax-product-app\src" "$out\src" -Recurse

if (Test-Path "tax-product-app-submission.zip") { Remove-Item "tax-product-app-submission.zip" -Force }
Compress-Archive -Path "$out\*" -DestinationPath "tax-product-app-submission.zip"
```

## Run after unzip

```bash
npm install
npm run dev
```

Open: http://localhost:3000
