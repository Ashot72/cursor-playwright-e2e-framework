/**
 * Run only via `npm run test:setup` (see scripts/refresh-auth.mjs).
 * Launches Playwright with E2E_REFRESH_AUTH so global-setup.ts can refresh
 * playwright/.auth/user.json. No SharePoint / product flows here.
 */
import { test } from "@playwright/test";

test("auth storage refresh completes", async () => {
  // global-setup.ts already ran; session persisted to playwright/.auth/user.json
});
