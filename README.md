# Reelax — Billing & Checkout

A pixel-accurate, responsive billing and checkout UI for the Reelax platform, built from the provided Figma design reference.

## Project overview

This frontend-only application implements a dashboard-style billing page with:

- Top navigation (search, upgrade, create campaign, profile)
- Billing information form with validation-ready fields
- Order summary with plan details, wallet balance, coupons, tax breakdown, and payment CTA

All data is mocked locally with React `useState` — no backend or API calls.

## Tech stack

- **React 19** (JavaScript, functional components)
- **Vite 8** — dev server and build tooling
- **Tailwind CSS 3** — utility-first styling
- **Lucide React** — icons
- **PostCSS** + **Autoprefixer**

## Project structure

```
src/
├── assets/
├── components/
│   ├── common/       # Button, InputField, SelectField, Card
│   ├── layout/       # Header
│   └── billing/      # BillingForm, OrderSummary, CouponSection
├── data/             # Mock data (plans, coupons, states)
├── pages/            # BillingPage
├── App.jsx
├── main.jsx
└── index.css
```

## Setup instructions

1. **Clone or download** this repository.
2. **Navigate** to the project folder:

   ```bash
   cd reelax-assignment
   ```

3. **Install dependencies**:

   ```bash
   npm install
   ```

## Run instructions

Start the development server:

```bash
npm run dev
```

Open the URL shown in the terminal (typically `http://localhost:5173`).

## Build instructions

Create a production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Linting

```bash
npm run lint
```

## Responsive behavior

| Breakpoint | Layout |
|------------|--------|
| Mobile | Single column; stacked form and order summary; compact navbar |
| Tablet | Improved spacing; two-column form grid |
| Desktop | Two-column page layout (billing left, summary right) |

## Notes

- Form state is held in React only; submit actions are placeholders.
- Coupon and wallet interactions update UI state without recalculating totals (design uses fixed mock amounts).
