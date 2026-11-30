const fs = require("fs");
const path = require("path");

const resultsDirectory = path.resolve("allure-results");

if (!fs.existsSync(resultsDirectory)) {
  process.exit(0);
}

const resultFiles = fs.readdirSync(resultsDirectory)
  .filter((fileName) => fileName.endsWith("-result.json"));

if (resultFiles.length === 0) {
  process.exit(0);
}

const results = resultFiles.map((fileName) => {
  const filePath = path.join(resultsDirectory, fileName);
  const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
  return {
    fileName,
    filePath,
    timestamp: data.start || data.stop || 0,
  };
});

const latestTimestamp = Math.max(...results.map((result) => result.timestamp));
const latestDate = new Date(latestTimestamp).toISOString().slice(0, 10);
const latestFiles = new Set();

for (const result of results) {
  if (new Date(result.timestamp).toISOString().slice(0, 10) === latestDate) {
    latestFiles.add(result.fileName);
  } else {
    fs.unlinkSync(result.filePath);
  }
}

for (const fileName of fs.readdirSync(resultsDirectory)) {
  if (fileName.endsWith("-container.json")) {
    fs.unlinkSync(path.join(resultsDirectory, fileName));
  }
}

const latestAttachments = new Set();
const legacyProjectSuites = new Set(["chromium", "Browser Testing-Chrome"]);
const sanityTestCases = new Set(["001", "002", "003", "0003", "0006", "0009", "0315"]);
const regressionTestCases = new Set(["004", "008", "010", "011", "012", "013", "015", "016"]);

for (const fileName of latestFiles) {
  const filePath = path.join(resultsDirectory, fileName);
  const data = JSON.parse(fs.readFileSync(filePath, "utf8"));

  normalizeSuiteLabel(data);
  fs.writeFileSync(filePath, JSON.stringify(data));

  collectAttachmentSources(data, latestAttachments);
}

for (const fileName of fs.readdirSync(resultsDirectory)) {
  if (
    fileName.includes("-attachment.") &&
    !latestAttachments.has(fileName)
  ) {
    fs.unlinkSync(path.join(resultsDirectory, fileName));
  }
}

function collectAttachmentSources(value, sources) {
  if (!value || typeof value !== "object") {
    return;
  }

  if (typeof value.source === "string") {
    sources.add(value.source);
  }

  for (const nestedValue of Object.values(value)) {
    collectAttachmentSources(nestedValue, sources);
  }
}

function normalizeSuiteLabel(result) {
  const suiteLabel = (result.labels || []).find(
    (label) => label.name === "parentSuite",
  );
  if (!suiteLabel) {
    return;
  }

  const labels = result.labels || [];
  const tags = labels
    .filter((label) => label.name === "tag")
    .map((label) => label.value.toLowerCase());
  const testCaseId = String(result.name || "").match(/\bTC-?(\d+)\b/i)?.[1];
  if (
    tags.includes("regression") ||
    (testCaseId !== undefined && regressionTestCases.has(testCaseId))
  ) {
    suiteLabel.value = "Regression";
  } else if (
    tags.includes("sanity") ||
    (testCaseId !== undefined && sanityTestCases.has(testCaseId))
  ) {
    suiteLabel.value = "Sanity";
  } else if (legacyProjectSuites.has(suiteLabel.value)) {
    suiteLabel.value = "Smoke";
  }
}

console.log(`Retained Allure results from ${latestDate}.`);
