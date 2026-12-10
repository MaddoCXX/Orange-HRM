import { Page, Locator, BrowserContext } from "@playwright/test";

export class SideBar {
  readonly page: Page;
  readonly context: BrowserContext;

  constructor(page: Page, context: BrowserContext) {
    this.page = page;
    this.context = context;
  }

  rootMenu(name: string): Locator {
    return this.page.getByRole("link", { name });
  }

  get sidePanelButton(): Locator {
    return this.page
      .getByRole("navigation", { name: "Sidepanel" })
      .getByRole("button");
  }

  get orangeBanner(): Locator {
    return this.page.getByRole("link", { name: "client brand banner" });
  }

  get searchBar(): Locator {
    return this.page.getByRole("textbox", { name: "Search" });
  }

  get admin(): Locator {
    return this.rootMenu("Admin");
  }

  get PIM(): Locator {
    return this.rootMenu("PIM");
  }

  get leave(): Locator {
    return this.rootMenu("Leave");
  }

  get time(): Locator {
    return this.rootMenu("Time");
  }

  get recruitment(): Locator {
    return this.rootMenu("Recruitment");
  }

  get myInfo(): Locator {
    return this.rootMenu("My Info");
  }

  get performance(): Locator {
    return this.rootMenu("Performance");
  }

  get dashboard(): Locator {
    return this.rootMenu("Dashboard");
  }

  get directory(): Locator {
    return this.rootMenu("Directory");
  }

  get maintenance(): Locator {
    return this.rootMenu("Maintenance");
  }

  get claim(): Locator {
    return this.rootMenu("Claim");
  }

  get buzz(): Locator {
    return this.rootMenu("Buzz");
  }
}
