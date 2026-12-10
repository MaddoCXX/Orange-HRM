import { test as base, expect } from "@playwright/test";
import { BasePage } from "../base/base";
import { AdminPage } from "../pom/admin/user-management";

type fixtures = {
  basePage: BasePage;
  adminPage: AdminPage;
};

export const test = base.extend<fixtures>({
  basePage: async ({ page, context }, use) => {
    const basePage = new BasePage(page, context);
    await use(basePage);
  },

  adminPage: async ({ page, context }, use) => {
    const adminPage = new AdminPage(page, context);
    await use(adminPage);
  },
});

export { expect };
