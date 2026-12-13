# Playwright TypeScript Learning Project

A small project for learning Playwright browser and API testing with TypeScript.

## Prerequisites

- Node.js 22 or newer
- npm

## Setup

```powershell
npm install
npx playwright install chromium
```

## Commands

```powershell
npm test                 # Run tests
npm run test:headed      # Watch the browser while tests run
npm run test:ui          # Open Playwright's interactive UI
npm run test:report      # Open the HTML report
npm run build            # Type-check the project
```

## Awesome Pizza E2E tests

- Start the Awesome Pizza app at `http://localhost:3000` before running the E2E suite.
- Set `BASE_URL` to target another app instance, for example `$env:BASE_URL = "http://localhost:3001"`.
- `tests/order-management.spec.ts` covers order creation, lookup persistence, delivery, and cancellation.
- `tests/staff-access.spec.ts` covers protected-page access, login failure, successful login, and logout.
- `tests/customer-experience.spec.ts` covers cart validation and lookup errors.
- `tests/theme-persistence.spec.ts` covers theme persistence and records video evidence.
- `tests/mobile-ordering.spec.ts` checks the ordering controls at a mobile viewport.

Order-management tests create two uniquely named orders per run and update them to delivered/canceled states. The app did not expose an order listing endpoint for cleanup during inspection.
