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

## Learn by changing the examples

- `tests/learning.spec.ts` demonstrates navigation, assertions, locators, forms, and API requests.
- `playwright.config.ts` configures the browser, base URL, traces, screenshots, and reports.

Try changing a locator, adding a test, or deliberately changing an assertion, then run `npm test`.
