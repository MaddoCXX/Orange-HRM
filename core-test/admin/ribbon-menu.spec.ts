import { test, expect } from "../../fixtures/index";

test.describe("Validate Admin page elements", () => {
  test.beforeEach(async ({ basePage, adminPage }) => {
    await basePage.login();
    await basePage.waitLoadPage();
    await basePage.sidebar.admin.click();
  });

  test("Validate admin page ribbon", async ({ adminPage }) => {
    const ribbon = await adminPage.getRibbonElements();

    await expect(ribbon.userManagement).toBeVisible();
    await expect(ribbon.job).toBeVisible();
    await expect(ribbon.organization).toBeVisible();
    await expect(ribbon.qualifications).toBeVisible();
    await expect(ribbon.nationalities).toBeVisible();
    await expect(ribbon.corporateBranding).toBeVisible();
    await expect(ribbon.configuration).toBeVisible();
  });
});
