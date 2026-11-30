import type { Locator, Page } from "@playwright/test";

export class MyEarningsPage {
  constructor(private readonly page: Page) {}

  async openFromReportsMenu(): Promise<void> {
    const navigation = this.page.locator("#hidenav");
    await navigation.getByText("Reports", { exact: true }).hover();
    await navigation
      .getByRole("link", { name: "My Earnings", exact: true })
      .click();
  }

  heading(): Locator {
    return this.page.getByRole("heading", {
      name: "My Earnings",
      exact: true,
    });
  }
}
