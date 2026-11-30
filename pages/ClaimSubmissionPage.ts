import type { Locator, Page } from "@playwright/test";

type SelectOption = {
  label: string;
  value: string;
};

export class ClaimSubmissionPage {
  constructor(private readonly page: Page) {}

  async openFromOperationsMenu(): Promise<void> {
    const navigation = this.page.locator("#hidenav");
    await navigation.getByText("Operations", { exact: true }).hover();
    await navigation
      .getByRole("link", { name: "Submit Claim", exact: true })
      .click();
  }

  heading(name: string): Locator {
    return this.page.getByRole("heading", { name, exact: true });
  }

  private select(index: number): Locator {
    return this.page.locator("main select").nth(index);
  }

  async selectWorkbookOption(index: number, label: string): Promise<void> {
    const select = this.select(index);
    await select
      .locator("option")
      .filter({ hasText: label })
      .first()
      .waitFor({ state: "attached" });

    const options = await select.locator("option").evaluateAll(
      (elements): SelectOption[] =>
        elements.map((option) => ({
          label: (option.textContent ?? "").trim(),
          value: (option as HTMLOptionElement).value,
        })),
    );
    const normalizedLabel = label.trim().toLowerCase();
    const option =
      options.find((candidate) => candidate.label.toLowerCase() === normalizedLabel) ??
      options.find((candidate) =>
        candidate.label.toLowerCase().startsWith(`${normalizedLabel}(`),
      );
    if (!option) {
      throw new Error(
        `Option "${label}" was not found in claim form selector ${index}.`,
      );
    }

    await select.selectOption(option.value);
  }

  serialNumberField(): Locator {
    return this.page.locator('input[formcontrolname="serialNumber"]');
  }

  poNumberField(): Locator {
    return this.page.locator('input[formcontrolname="poNumber"]');
  }

  previewButton(): Locator {
    return this.page.getByRole("button", { name: "Preview", exact: true });
  }

  previewDialog(): Locator {
    return this.page.getByRole("dialog", { name: "Claim Preview" });
  }

  submitButton(): Locator {
    return this.page.getByRole("button", { name: "Submit Claim", exact: true });
  }

  successDialog(): Locator {
    return this.page.getByRole("dialog", { name: "Success!" });
  }

  serialValidationErrorDialog(): Locator {
    return this.page.getByRole("dialog", { name: "Validation Error" });
  }
}
