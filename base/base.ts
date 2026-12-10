import { Page, BrowserContext } from "@playwright/test";
import { SideBar } from "../component/sidebar";

export class BasePage {
  readonly page: Page;
  readonly context: BrowserContext;
  readonly sidebar: SideBar;

  constructor(page: Page, context: BrowserContext) {
    this.page = page;
    this.context = context;
    this.sidebar = new SideBar(page, context);
  }

  async login() {
    await this.page.goto("/");

    await this.page
      .getByRole("textbox", { name: "Username" })
      .fill(process.env.HRM_USER);

    await this.page
      .getByRole("textbox", { name: "Password" })
      .fill(process.env.HRM_PASSWORD);

    await this.page.getByRole("button", { name: "Login" }).click();
  }

  async waitLoadPage() {
    await this.page.waitForLoadState();
  }
}
