import type { Page } from "@playwright/test";

export class CpcPage {
  constructor(private readonly page: Page) {}

  async openLoginPage(url: string): Promise<void> {
    await this.page.goto(url);
  }

  async login(username: string, password: string): Promise<void> {
    const usernameInput = this.page.getByRole("textbox", {
      name: "Enter username",
    });
    const passwordInput = this.page.getByRole("textbox", {
      name: "Enter password",
    });
    const signInButton = this.page.getByRole("button", { name: "Sign In" });

    await usernameInput.fill(username);
    await passwordInput.fill(password);
    await signInButton.click();

    if (!username.trim() || !password.trim()) {
      return;
    }

    const rateLimitDialog = this.page.getByRole("dialog").filter({
      hasText: /Too many failed login attempts/i,
    });
    const invalidLoginText = this.page.getByText(
      "Invalid username or password. Please try again.",
      { exact: true },
    );

    for (let attempt = 0; attempt < 2; attempt++) {
      const outcome = await Promise.race([
        this.page
          .waitForURL((url) => !/\/login$/i.test(url.pathname), {
            timeout: 15_000,
          })
          .then(() => "navigated" as const)
          .catch(() => "timeout" as const),
        invalidLoginText
          .waitFor({ state: "visible", timeout: 15_000 })
          .then(() => "invalid" as const)
          .catch(() => "timeout" as const),
        rateLimitDialog
          .waitFor({ state: "visible", timeout: 15_000 })
          .then(() => "ratelimited" as const)
          .catch(() => "timeout" as const),
      ]);

      if (outcome !== "ratelimited") {
        return;
      }

      await rateLimitDialog
        .getByRole("button", { name: "OK", exact: true })
        .click();
      await this.page.waitForTimeout(62_000);
      await usernameInput.fill(username);
      await passwordInput.fill(password);
      await signInButton.click();
    }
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
