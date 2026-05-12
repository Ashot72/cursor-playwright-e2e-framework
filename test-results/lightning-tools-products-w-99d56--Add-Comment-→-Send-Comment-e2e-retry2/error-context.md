# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: lightning-tools-products-webinar-comments.spec.ts >> Lightning Tools — public marketing funnel >> Products → Social Squared → Latest Webinar Recording → Add Comment → Send Comment
- Location: tests\lightning-tools-products-webinar-comments.spec.ts:16:7

# Error details

```
Error: page.goto: Protocol error (Page.navigate): Cannot navigate to invalid URL
Call log:
  - navigating to "/", waiting until "domcontentloaded"

```

# Test source

```ts
  1  | import { expect, test } from "@playwright/test";
  2  | 
  3  | function getLightningBaseUrl(): string {
  4  |   const raw =
  5  |     process.env.LIGHTNINGTOOLS_BASE_URL?.trim() ||
  6  |     process.env.PUBLIC_PAGE_URL?.trim() ||
  7  |     "";
  8  |   return raw.replace(/\/?$/, "/");
  9  | }
  10 | 
  11 | test.describe("Lightning Tools — public marketing funnel", () => {
  12 |   /**
  13 |    * Exercises Products megamenu → Social Squared product page (article#post-29316) →
  14 |    * “Latest Webinar Recording” → webinar detail → fill comment form, submit, URL must change.
  15 |    */
  16 |   test("Products → Social Squared → Latest Webinar Recording → Add Comment → Send Comment", async ({
  17 |     page,
  18 |   }) => {
  19 |     const base = getLightningBaseUrl();
> 20 |     await page.goto(base, { waitUntil: "domcontentloaded", timeout: 120_000 });
     |                ^ Error: page.goto: Protocol error (Page.navigate): Cannot navigate to invalid URL
  21 | 
  22 |     const productsMega = page.locator("#menu-item-26943");
  23 |     await productsMega.locator("> a").first().hover({ force: false });
  24 | 
  25 |     const megaPanel = productsMega.locator(".megamenu-template");
  26 |     await expect(megaPanel).toBeVisible({ timeout: 20_000 });
  27 | 
  28 |     const socialSquaredInMega = megaPanel.locator(
  29 |       'a[href*="social-squared-sharepoint-discussion-board"]',
  30 |     );
  31 |     await expect(socialSquaredInMega.first()).toBeVisible({ timeout: 10_000 });
  32 |     await socialSquaredInMega.first().click();
  33 | 
  34 |     await expect(page).toHaveURL(/social-squared-sharepoint-discussion-board/, {
  35 |       timeout: 45_000,
  36 |     });
  37 |     await expect(page.locator("article#post-29316")).toBeAttached();
  38 | 
  39 |     const webinarCta = page.getByRole("link", {
  40 |       name: /^latest webinar recording$/i,
  41 |     });
  42 |     await webinarCta.scrollIntoViewIfNeeded();
  43 |     await expect(webinarCta).toBeVisible({ timeout: 30_000 });
  44 |     await webinarCta.click();
  45 | 
  46 |     await expect(page).toHaveURL(
  47 |       /breaking-down-information-silos-with-social-squared/,
  48 |       { timeout: 45_000 },
  49 |     );
  50 | 
  51 |     const addCommentHeading = page.getByRole("heading", {
  52 |       name: /add comment/i,
  53 |     });
  54 |     await addCommentHeading.scrollIntoViewIfNeeded();
  55 |     await expect(addCommentHeading).toBeVisible({ timeout: 30_000 });
  56 | 
  57 |     const commentForm = page.locator("form#commentform");
  58 |     await expect(commentForm).toBeVisible({ timeout: 15_000 });
  59 | 
  60 |     await commentForm.locator("textarea#comment").fill(
  61 |       "No need for the demo, I liked the app",
  62 |     );
  63 |     await commentForm.locator("input#comment-author").fill("SharePoint guest user");
  64 |     await commentForm.locator("input#comment-email").fill("guest@gmail.com");
  65 | 
  66 |     const submit = commentForm.locator("button#submit[type='submit']");
  67 |     await expect(submit).toBeVisible({ timeout: 15_000 });
  68 |     await expect(submit).toHaveAttribute("value", "Send Comment");
  69 |     await expect(submit).toHaveClass(/gem-button/);
  70 | 
  71 |     const urlBefore = page.url();
  72 |     await Promise.all([
  73 |       page.waitForURL((url) => url.href !== urlBefore, { timeout: 45_000 }),
  74 |       submit.click(),
  75 |     ]);
  76 |     expect(page.url()).not.toBe(urlBefore);
  77 |   });
  78 | });
  79 | 
```