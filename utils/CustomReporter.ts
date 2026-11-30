import type {
  FullResult,
  Reporter,
  TestCase,
  TestResult,
} from "@playwright/test/reporter";

export default class CustomReporter implements Reporter {
  private startedAt = 0;
  private passed = 0;
  private failed = 0;
  private skipped = 0;

  onBegin(): void {
    this.startedAt = Date.now();
  }

  onTestEnd(test: TestCase, result: TestResult): void {
    if (result.status === "skipped") {
      this.skipped++;
    } else if (result.status === test.expectedStatus) {
      this.passed++;
    } else {
      this.failed++;
    }
  }

  onEnd(result: FullResult): void {
    const duration = ((Date.now() - this.startedAt) / 1000).toFixed(2);

    console.log("\nCustom test summary");
    console.log(`Status: ${result.status}`);
    console.log(`Passed: ${this.passed}`);
    console.log(`Failed: ${this.failed}`);
    console.log(`Skipped: ${this.skipped}`);
    console.log(`Duration: ${duration}s`);
  }
}