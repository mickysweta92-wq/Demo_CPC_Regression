import type { Locator, Page } from "@playwright/test";

export class ClaimsSubmittedPage {
  constructor(private readonly page: Page) {}

  async openFromReportsMenu(): Promise<void> {
    const navigation = this.page.locator("#hidenav");
    await navigation.getByText("Reports", { exact: true }).hover();
    await navigation
      .getByRole("link", { name: "Claims Submitted", exact: true })
      .click();
  }

  heading(): Locator {
    return this.page.getByRole("heading", {
      name: "Claims Submitted",
      exact: true,
    });
  }

  dateField(index: number): Locator {
    return this.page.getByPlaceholder("MM-DD-YYYY").nth(index);
  }

  filterField(placeholder: string): Locator {
    return this.page.getByPlaceholder(placeholder, { exact: true });
  }

  filterLabel(name: string): Locator {
    return this.page.locator("#form-single").getByText(name, { exact: true });
  }

  filterSelect(index: number): Locator {
    return this.page.locator("main select").nth(index);
  }

  actionButton(name: string): Locator {
    return this.page.getByRole("button", { name, exact: true });
  }

  tableHeader(name: string): Locator {
    const table = this.page.getByRole("table");
    return name === "Claim Details"
      ? table.getByRole("columnheader", { name, exact: true })
      : table.getByRole("button", { name, exact: true });
  }

  firstClaimRow(): Locator {
    return this.page.getByRole("table").getByRole("row").nth(1);
  }

  viewDetailsLink(row: Locator): Locator {
    return row.getByRole("link", { name: "View Details", exact: true });
  }

  detailHeading(): Locator {
    return this.page.getByRole("heading", {
      name: "Claim Details",
      exact: true,
    });
  }

  detailField(name: string): Locator {
    return this.page.getByRole("textbox", { name, exact: true });
  }

  claimRow(serialOrClaimNumber: string): Locator {
    return this.page.getByRole("table").getByRole("row").filter({
      has: this.page.getByRole("cell", {
        name: serialOrClaimNumber,
        exact: true,
      }),
    });
  }

  claimNumberCell(row: Locator): Locator {
    return row.getByRole("cell").nth(1);
  }

  async filterByClaimNumber(claimNumber: string): Promise<void> {
    await this.filterField("Claim Number").fill(claimNumber);
    await this.actionButton("Apply Filter").click();
  }
}
