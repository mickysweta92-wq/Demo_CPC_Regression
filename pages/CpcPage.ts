import type { Page } from "@playwright/test";

export class CpcPage {
  constructor(private readonly page: Page) {}

  async openLoginPage(url: string): Promise<void> {
    await this.page.goto(url);
  }

  async login(username: string, password: string): Promise<void> {
    await this.page.getByRole("textbox", { name: "Enter username" }).fill(username);
    await this.page.getByRole("textbox", { name: "Enter password" }).fill(password);
    await this.page.getByRole("button", { name: "Sign In" }).click();
  }

  async openEligibleProducts(): Promise<void> {
    const navigation = this.page.getByRole("navigation");
    await navigation.getByText("Info", { exact: true }).hover();
    await navigation.getByRole("link", { name: "Eligible Products" }).click();
  }

  async searchForProduct(productName: string): Promise<void> {
    const search = this.page.getByRole("searchbox");
    await search.fill(productName);
    await search.press("Enter");
  }

  async getFirstEligibleProductName(): Promise<string> {
    return (
      await this.page
        .getByRole("table")
        .getByRole("row")
        .nth(1)
        .getByRole("cell")
        .nth(2)
        .innerText()
    ).trim();
  }

  async logout(): Promise<void> {
    await this.page.getByRole("img", { name: "Log out icon" }).click();
  }

  async clickCanonLogo(): Promise<void> {
    await this.page.getByRole("link", { name: "Canon Pinnacle Club" }).click();
  }
}
