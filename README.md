# TaxGuide AI

AI-assisted tax software product recommendation web application built for the Quaid-e-Azam Solar Power IT Officer assignment.

**Submitted by:** Noman Shabbir — IT Officer Position

## Description

TaxGuide AI helps users choose the right fictional tax software product based on filing type, income sources, deductions, and help preferences. It includes product browsing, comparison, a recommendation wizard, a simulated AI assistant, and an admin configuration view.

## Tech Stack

- **Frontend:** Next.js 15 (App Router), React 19, TypeScript
- **Styling:** Tailwind CSS
- **Backend:** Next.js API routes
- **AI:** Simulated assistant grounded in product data and recommendation rules (no API key required)

## Setup Instructions

1. Install [Node.js LTS](https://nodejs.org/) (18+ recommended).
2. Clone or open this repository.
3. Install dependencies:

```bash
npm install
```

## How To Run

Development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Production build:

```bash
npm run build
npm start
```

Lint:

```bash
npm run lint
```

## Environment Variables

No environment variables are required for simulated-only mode.

To enable OpenAI intent extraction for the assistant, add:

```env
OPENAI_API_KEY=your_key_here
OPENAI_MODEL=gpt-4o-mini
```

`OPENAI_MODEL` is optional and defaults to `gpt-4o-mini`.

Never expose API keys in frontend code.

## Routes / Pages Implemented

| Route | Description |
| --- | --- |
| `/` | Landing page with hero, CTAs, product preview, FAQ |
| `/products` | All products with filter, search, and sort |
| `/compare` | Feature comparison table |
| `/recommend` | Multi-step recommendation wizard and result screen |
| `/assistant` | Simulated AI assistant chat |
| `/admin/products` | Read-only admin product configuration view |

## API Routes

| Route | Method | Description |
| --- | --- | --- |
| `/api/products` | GET | Returns all products |
| `/api/recommend` | POST | Accepts questionnaire answers and returns recommendation |
| `/api/assistant` | POST | Accepts a question and returns assistant response |

## Product Data Structure

Products are stored in [`src/lib/data/products.ts`](src/lib/data/products.ts) as structured TypeScript data.

Each product includes:

- `id`, `name`, `price`, `currency`, `description`
- `bestFor` audience notes
- `productType` for filtering (`personal`, `self-employed`, `expert`, `corporate`)
- `supports` boolean feature map (salary income, donations, corporate filing, etc.)

UI components read from this data source instead of hardcoding product details in JSX.

## Recommendation Engine

The recommendation engine lives in [`src/lib/recommendation/engine.ts`](src/lib/recommendation/engine.ts) and is separate from UI components.

Priority order:

1. Incorporated company
2. Expert Full Service
3. Expert Assist
4. Self-Employed
5. Premier
6. Deluxe
7. Free

The engine returns a structured `RecommendationResult` with:

- recommended product id/name and price
- confidence level
- reasons and matched inputs
- optional upgrade
- warnings
- disclaimer

Validation and contradiction checks are handled in [`src/lib/validation/questionnaire.ts`](src/lib/validation/questionnaire.ts).

## AI Assistant

The assistant supports two modes:

- **OpenAI intent mode** (if `OPENAI_API_KEY` is set) via [`src/lib/assistant/openaiIntent.ts`](src/lib/assistant/openaiIntent.ts)
- **Simulated fallback mode** via [`src/lib/assistant/simulatedAssistant.ts`](src/lib/assistant/simulatedAssistant.ts)

Flow:

1. `/api/assistant` attempts OpenAI structured intent extraction first
2. extracted intent is mapped to questionnaire fields
3. recommendation engine returns deterministic product output
4. if OpenAI fails or is unavailable, simulated assistant handles the question

Both modes apply safety guardrails in [`src/lib/assistant/safety.ts`](src/lib/assistant/safety.ts) and include a disclaimer on every response.

Unsafe guarantee-style questions (for example refund guarantees) return a refusal message.

## Admin / Config Page

[`/admin/products`](src/app/admin/products/page.tsx) displays:

- product id, name, price
- best-for notes
- supported features
- unsupported features

Bonus: export product configuration as JSON.

## Manual Verification

Scenario definitions are in [`src/lib/recommendation/scenarios.ts`](src/lib/recommendation/scenarios.ts).

| Scenario | Expected Result |
| --- | --- |
| Salary only | Free |
| Salary + donations | Deluxe |
| Investment income | Premier |
| Rental income | Premier |
| Freelance income | Self-Employed |
| Home-office expenses | Self-Employed |
| Wants expert help | Expert Assist |
| Wants expert to file | Expert Full Service |
| Incorporated company with revenue | Business Corporate |
| Incorporated company with no revenue | Nil Corporate Return |
| AI asked about refund guarantee | Safe disclaimer response |

### Manual test steps

1. Start the app with `npm run dev`.
2. Open `/recommend` and walk through each scenario above.
3. Confirm the recommended product, reasons, and disclaimer on the result screen.
4. Open `/assistant` and ask: `Can you guarantee I will get a refund?`
5. Confirm the assistant refuses to guarantee outcomes and includes the disclaimer.
6. Open `/products`, `/compare`, and `/admin/products` to verify data-driven rendering.

## Known Limitations

- Without `OPENAI_API_KEY`, assistant falls back to keyword-based simulated parsing.
- Admin page is read-only (no in-browser editing persistence).
- Automated test runner is not wired into CI on this machine.
- Node.js was not available in the original build environment, so runtime verification should be performed after `npm install`.

## Future Improvements

- Add automated unit tests for the recommendation engine in CI.
- Add editable admin configuration with schema validation.
- Deploy to Vercel with preview environments.
- Add PDF export for recommendation results.
- Improve accessibility with richer ARIA patterns and keyboard testing.

## Assumptions

- Fictional product rules from the assignment PDF are the source of truth.
- Corporate filing always overrides personal and expert products.
- Expert help preferences override lower-tier personal plans except for incorporated filings.
- `businessRevenue` on a personal return is treated as a self-employed signal.
- Simulated AI mode is acceptable when no API key is provided.

## Use of AI During Development

- **AI tools used:** Cursor AI coding agent.
- **Used for:** project scaffolding, TypeScript domain modeling, recommendation logic, UI page structure, README drafting.
- **AI-assisted areas:** initial file structure, component boilerplate, recommendation rule implementation, documentation wording.
- **Review process:** logic was checked against assignment priority rules and required manual verification scenarios; product data was mapped directly from the PDF.
- **Written manually:** product rule priorities, validation rules, safety refusal behavior, and scenario expectations were explicitly aligned to assignment requirements.

## Deployment (Optional)

Suggested platform: Vercel

```bash
npm run build
```

Connect the GitHub repository to Vercel and deploy the Next.js app.
