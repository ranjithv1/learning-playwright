# Awesome Pizza E2E Test Strategy

## Application overview

The application serves a pizza menu, cart, order placement and lookup, staff login, and a protected staff page. The daily menu is loaded from `/api/daily-menu`; order and authentication actions use the app's API.

The page and its scripts were fetched from `http://localhost:3000`. The menu endpoint returned five items. The browser executable was missing during initial inspection; Chromium was installed for the E2E test run.

## Critical user journeys

1. **Place and retrieve an order**
   - Wait for menu items to load.
   - Add multiple pizzas and verify cart items, quantities, and total.
   - Enter a customer name and place the order.
   - Verify the success message, order details, and cleared cart.
   - Look up the returned order ID and verify the saved customer and items.

2. **Cart and form validation**
   - Verify the place-order button is disabled until both a customer name and an item are provided.
   - Remove an item and verify the cart updates.
   - Submit an empty order lookup and verify validation feedback.

3. **Order lookup errors**
   - Look up a nonexistent order ID.
   - Verify an error is shown and order details are hidden.
   - Verify pressing Enter submits the lookup.

4. **Staff access and order status**
   - Verify invalid login feedback.
   - Log in successfully and verify navigation to the protected page.
   - Verify direct access to the protected page is blocked when unauthenticated.
   - Exercise a valid order's status progression and cancellation.

5. **Theme preference**
   - Toggle dark mode, reload, and verify the selected theme persists.

## Tooling and environment

- Use Playwright with TypeScript and the real app/API for primary user journeys.
- Run Chromium first; include a mobile viewport check for the ordering flow.
- Optionally add cross-browser smoke tests in CI.
- Start the app before the tests. Configure Playwright's `baseURL` as `http://localhost:3000`.
- Override the target with the `BASE_URL` environment variable when needed.
- Add Playwright `webServer` configuration only when a reliable app startup command is available.
- Keep the Playwright base URL pointed at the running app rather than `https://playwright.dev`.
- Run the suite with `npm test`.

## Implemented specs and data handling

- `tests/order-management.spec.ts` covers order creation, read-back after reload, delivery status progression, and cancellation.
- `tests/staff-access.spec.ts` covers unauthenticated access, invalid and valid login, protected content, and logout.
- `tests/customer-experience.spec.ts` covers cart validation and invalid lookup.
- `tests/theme-persistence.spec.ts` covers theme persistence and records video evidence.
- `tests/mobile-ordering.spec.ts` checks the menu and cart at a mobile viewport.
- The app did not expose an order listing or cleanup endpoint during inspection. The order flow uses unique customer names and leaves its two test orders in delivered/canceled states; reset test data before running against a shared or production-like environment.

## Test data and reliability

- Create orders during the test rather than relying on fixed IDs or pre-existing data.
- Use unique customer names or identifiers to prevent collisions between runs.
- Clean up created orders or reset the test database after each flow, if supported.
- Keep each test independent and assert the user-visible result as well as the relevant API response.
- Avoid mocking the API for the main order and authentication journeys; use mocks only for isolated error scenarios that cannot be triggered reliably through the real service.
