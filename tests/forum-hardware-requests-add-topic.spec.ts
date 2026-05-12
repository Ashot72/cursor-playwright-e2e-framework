import { expect, test } from "@playwright/test";

const FORUM_PAGE_URL =
  "https://lightningtoolsdev.sharepoint.com/forums/SitePages/Social-Squared.aspx";

test.describe("SocialSquared forum canvas", () => {
  test("Hardware Requests & Fixes opens topic view with Add new Topic visible", async ({
    page,
  }) => {
    await page.goto(FORUM_PAGE_URL, {
      waitUntil: "domcontentloaded",
      timeout: 180_000,
    });

    const forumButtons = page.getByRole("button", {
      name: "Hardware Requests & Fixes",
    });
    const forumEntry = forumButtons.first();
    await expect(forumEntry).toBeVisible({ timeout: 60_000 });
    await forumEntry.scrollIntoViewIfNeeded();
    await forumEntry.click();

    await page.waitForLoadState("networkidle").catch(() => {});

    const addTopic = page.getByText("Add new Topic", { exact: true });
    await expect(addTopic).toBeVisible({ timeout: 60_000 });
    await addTopic.scrollIntoViewIfNeeded();

    const webPartRoot = page.locator('[id*="SocialSquaredWebPart"]').first();
    await expect(webPartRoot).toBeVisible({ timeout: 60_000 });

    const commandBarAdd = webPartRoot
      .locator(
        'button.ms-CommandBarItem-link:has([data-icon-name="Add"])',
      )
      .first();
    await expect(commandBarAdd).toBeVisible({ timeout: 60_000 });
    await commandBarAdd.click();

    const titleInput = webPartRoot
      .locator('input.ms-TextField-field[type="text"][required]')
      .first();
    await expect(titleInput).toBeVisible({ timeout: 60_000 });
    await titleInput.fill("test automation");

    const bodyEditor = webPartRoot.getByRole("textbox", {
      name: /Editor editing area: main/i,
    });
    await expect(bodyEditor).toBeVisible({ timeout: 60_000 });
    await bodyEditor.click();
    await bodyEditor.fill("test automation description");

    const submitAdd = webPartRoot
      .locator("button.ms-Button--primary:not(.ms-Button--commandBar)")
      .filter({ hasText: "Add" });
    await expect(submitAdd).toBeVisible({ timeout: 60_000 });
    await submitAdd.click();

    await expect(page).toHaveURL(/#\/topics/, { timeout: 120_000 });
  });
});
