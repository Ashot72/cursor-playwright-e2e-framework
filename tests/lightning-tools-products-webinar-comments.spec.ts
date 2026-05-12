import { expect, test } from "@playwright/test";

function getLightningBaseUrl(): string {
  const raw =
    process.env.LIGHTNINGTOOLS_BASE_URL?.trim() ||
    process.env.PUBLIC_PAGE_URL?.trim() ||
    "";
  return raw.replace(/\/?$/, "/");
}

test.describe("Lightning Tools — public marketing funnel", () => {
  /**
   * Exercises Products megamenu → Social Squared product page (article#post-29316) →
   * “Latest Webinar Recording” → webinar detail → fill comment form, submit, URL must change.
   */
  test("Products → Social Squared → Latest Webinar Recording → Add Comment → Send Comment", async ({
    page,
  }) => {
    const base = getLightningBaseUrl();
    await page.goto(base, { waitUntil: "domcontentloaded", timeout: 120_000 });

    const productsMega = page.locator("#menu-item-26943");
    await productsMega.locator("> a").first().hover({ force: false });

    const megaPanel = productsMega.locator(".megamenu-template");
    await expect(megaPanel).toBeVisible({ timeout: 20_000 });

    const socialSquaredInMega = megaPanel.locator(
      'a[href*="social-squared-sharepoint-discussion-board"]',
    );
    await expect(socialSquaredInMega.first()).toBeVisible({ timeout: 10_000 });
    await socialSquaredInMega.first().click();

    await expect(page).toHaveURL(/social-squared-sharepoint-discussion-board/, {
      timeout: 45_000,
    });
    await expect(page.locator("article#post-29316")).toBeAttached();

    const webinarCta = page.getByRole("link", {
      name: /^latest webinar recording$/i,
    });
    await webinarCta.scrollIntoViewIfNeeded();
    await expect(webinarCta).toBeVisible({ timeout: 30_000 });
    await webinarCta.click();

    await expect(page).toHaveURL(
      /breaking-down-information-silos-with-social-squared/,
      { timeout: 45_000 },
    );

    const addCommentHeading = page.getByRole("heading", {
      name: /add comment/i,
    });
    await addCommentHeading.scrollIntoViewIfNeeded();
    await expect(addCommentHeading).toBeVisible({ timeout: 30_000 });

    const commentForm = page.locator("form#commentform");
    await expect(commentForm).toBeVisible({ timeout: 15_000 });

    await commentForm.locator("textarea#comment").fill(
      "No need for the demo, I liked the app",
    );
    await commentForm.locator("input#comment-author").fill("SharePoint guest user");
    await commentForm.locator("input#comment-email").fill("guest@gmail.com");

    const submit = commentForm.locator("button#submit[type='submit']");
    await expect(submit).toBeVisible({ timeout: 15_000 });
    await expect(submit).toHaveAttribute("value", "Send Comment");
    await expect(submit).toHaveClass(/gem-button/);

    const urlBefore = page.url();
    await Promise.all([
      page.waitForURL((url) => url.href !== urlBefore, { timeout: 45_000 }),
      submit.click(),
    ]);
    expect(page.url()).not.toBe(urlBefore);
  });
});
