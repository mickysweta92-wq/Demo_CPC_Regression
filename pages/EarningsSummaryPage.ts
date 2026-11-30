import type { Locator, Page } from "@playwright/test";

export class EarningsSummaryPage {
  constructor(private readonly page: Page) {}

  async openFromInfoMenu(): Promise<void> {
    const navigation = this.page.getByRole("navigation");
    await navigation.getByText("Info", { exact: true }).hover();
    await navigation.getByRole("link", { name: "Earning Summary" }).click();
  }

  heading(name: string): Locator {
    return this.page.getByRole("heading", { name, exact: true });
  }

  text(content: string): Locator {
    return this.page.getByText(content, { exact: true });
  }

  programGuideLink(): Locator {
    return this.page.getByRole("link", { name: "Sales Representative Program Guide" });
  }

  getPageUrl(): string {
    return this.page.url();
  }

  awardsTables(): Locator {
    return this.page.getByRole("table").filter({
      has: this.page.getByRole("columnheader", { name: "Tier" }),
    });
  }
}
