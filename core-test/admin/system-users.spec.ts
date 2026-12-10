import { test, expect } from "../../fixtures/index";

test.describe("Validate system user elements section", () => {
  test.beforeEach(async ({ basePage, adminPage }) => {
    await basePage.login();
    await basePage.waitLoadPage();
    await adminPage.adminTabClick();
  });

  test("Validate the username textbox", async ({ adminPage }) => {
    await expect(adminPage.userNameTextBox).toBeVisible();
  });

  test("Validate if the user can input in username textbox", async ({
    adminPage,
  }) => {
    await adminPage.fillUserNameTexbox();
    await expect(adminPage.userNameTextBox).toHaveValue("geoff-test");
  });

  test("Validate that the user role is visible and select an option", async ({
    adminPage,
  }) => {
    await adminPage.clickUserRoleDropdown();
    await expect(adminPage.userRoleOptions.select).toBeVisible();
    await expect(adminPage.userRoleOptions.admin).toBeVisible();
    await expect(adminPage.userRoleOptions.ess).toBeVisible();
    await adminPage.userRoleOptions.admin.click();

    await expect(adminPage.userRoleSelectedValue).toHaveText("Admin");
  });

  test("Validate employee status if its visible and select and option", async ({
    adminPage,
  }) => {
    await expect(adminPage.employeeStatus).toBeVisible();
    await adminPage.employeeStatus.click();
    await expect(adminPage.employeeStatusOptions.enabled).toBeVisible();
    await expect(adminPage.employeeStatusOptions.disabled).toBeVisible();
    await adminPage.employeeStatusOptions.enabled.click();
  });
});
