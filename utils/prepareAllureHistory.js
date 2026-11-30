const fs = require("fs");
const path = require("path");

const source = path.resolve("allure-report", "history");
const destination = path.resolve("allure-results", "history");

fs.mkdirSync(destination, { recursive: true });

if (!fs.existsSync(source)) {
  console.log("No previous Allure history found. This report will start a new trend.");
  process.exit(0);
}

for (const fileName of fs.readdirSync(source)) {
  const sourceFile = path.join(source, fileName);
  const destinationFile = path.join(destination, fileName);

  if (fs.statSync(sourceFile).isFile()) {
    fs.copyFileSync(sourceFile, destinationFile);
  }
}

console.log("Copied Allure history for trend reporting.");
