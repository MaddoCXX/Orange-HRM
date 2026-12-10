import { Page, BrowserContext, Locator } from "@playwright/test";
import { BasePage } from "../../base/base";

export class AdminPage extends BasePage {
  readonly ribbon: Locator;
  readonly userRoleDropdownButton: Locator;
  readonly userNameTextBox: Locator;
  readonly userRoleSelectedValue: Locator;
  readonly employeeNameTextBox: Locator;
  readonly employeeStatus: Locator;

  constructor(page: Page, context: BrowserContext) {
    super(page, context);
    this.ribbon = this.page.getByRole("button");
    this.userRoleDropdownButton = this.page
      .locator(".oxd-icon.bi-caret-down-fill.oxd-select-text--arrow")
      .first();
    this.userNameTextBox = this.page.getByRole("textbox").nth(1);
    this.userRoleSelectedValue = this.page
      .locator(".oxd-select-text-input")
      .first();

    this.employeeNameTextBox = this.page.getByRole("textbox", {
      name: "Type for hints...",
    });
    this.employeeStatus = this.page.locator(
      "div:nth-child(4) > .oxd-input-group > div:nth-child(2) > .oxd-select-wrapper > .oxd-select-text > .oxd-select-text--after > .oxd-icon",
    );
  }

  async adminTabClick() {
    await this.page.getByRole("link", { name: "Admin" }).click();
  }

  async getRibbonElements() {
    const topbar = this.page.getByRole("navigation", { name: "Topbar Menu" });
    return {
      topbarMenu: topbar,
      tabs: topbar.getByRole("listitem"),
      userManagement: topbar
        .getByRole("listitem")
        .filter({ hasText: "User Management" }),
      job: topbar.getByRole("listitem").filter({ hasText: "Job" }),
      organization: topbar
        .getByRole("listitem")
        .filter({ hasText: "Organization" }),
      qualifications: topbar
        .getByRole("listitem")
        .filter({ hasText: "Qualifications" }),
      nationalities: topbar.getByRole("link", { name: "Nationalities" }),
      corporateBranding: topbar.getByRole("link", {
        name: "Corporate Branding",
      }),
      configuration: topbar
        .getByRole("listitem")
        .filter({ hasText: "Configuration" }),
    };
  }

  async clickUserRoleDropdown() {
    await this.userRoleDropdownButton.click();
  }

  async fillUserNameTexbox() {
    await this.userNameTextBox.fill("geoff-test");
  }

  get userRoleOptions() {
    return {
      select: this.page.getByRole("option", { name: "-- Select --" }),
      admin: this.page.getByRole("option", { name: "Admin" }),
      ess: this.page.getByRole("option", { name: "ESS" }),
    };
  }

  get employeeStatusOptions() {
    return {
      enabled: this.page.getByRole("option", { name: "Enabled" }),
      disabled: this.page.getByRole("option", { name: "Disabled" }),
    };
  }
}
