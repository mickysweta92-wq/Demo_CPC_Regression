import "dotenv/config";
import { test as base } from "@playwright/test";
import { allure } from "allure-playwright";
import { ClaimSubmissionPage } from "../pages/ClaimSubmissionPage";
import { CpcPage } from "../pages/CpcPage";
import { ClaimsSubmittedPage } from "../pages/ClaimsSubmittedPage";
import { EarningsSummaryPage } from "../pages/EarningsSummaryPage";
import { MyEarningsPage } from "../pages/MyEarningsPage";

type CpcFixtures = {
  allureSuite: void;
  claimSubmissionPage: ClaimSubmissionPage;
  cpcPage: CpcPage;
  claimsSubmittedPage: ClaimsSubmittedPage;
  earningsSummaryPage: EarningsSummaryPage;
  myEarningsPage: MyEarningsPage;
};

export const test = base.extend<CpcFixtures>({
  allureSuite: [
    async ({ }, use, testInfo) => {
      const suite = testInfo.tags.includes("@regression")
        ? "Regression"
        : testInfo.tags.includes("@sanity")
          ? "Sanity"
          : "Smoke";
      await allure.parentSuite(suite);
      await use();
    },
    { auto: true },
  ],

  cpcPage: async ({ page }, use) => {
    await use(new CpcPage(page));
  },

  claimSubmissionPage: async ({ page }, use) => {
    await use(new ClaimSubmissionPage(page));
  },
  claimsSubmittedPage: async ({ page }, use) => {
    await use(new ClaimsSubmittedPage(page));
  },
  earningsSummaryPage: async ({ page }, use) => {
    await use(new EarningsSummaryPage(page));
  },
  myEarningsPage: async ({ page }, use) => {
    await use(new MyEarningsPage(page));
  },
});
