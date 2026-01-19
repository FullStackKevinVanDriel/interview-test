const fs = require("fs");

class MarkdownReporter {
  constructor() {
    this.results = [];
  }

  stripAnsi(str) {
    return str.replace(/\x1b\[[0-9;]*m/g, "");
  }

  onTestEnd(test, result) {
    let error = null;
    if (result.error?.message) {
      error = this.stripAnsi(result.error.message).split("\n")[0];
    }
    this.results.push({
      title: test.title,
      status: result.status,
      error,
    });
  }

  onEnd() {
    const passed = this.results.filter((r) => r.status === "passed").length;
    const failed = this.results.filter((r) => r.status === "failed").length;

    let md = `# Test Results\n\n`;
    md += `**Passed:** ${passed} | **Failed:** ${failed} | **Total:** ${this.results.length}\n\n`;

    for (const r of this.results) {
      const icon = r.status === "passed" ? "PASS" : "FAIL";
      md += `## [${icon}] ${r.title}\n\n`;
      if (r.error) {
        md += `${r.error}\n\n`;
      }
    }

    if (!fs.existsSync("test-results")) {
      fs.mkdirSync("test-results");
    }
    fs.writeFileSync("test-results/results.md", md);
    console.log("\nResults written to test-results/results.md");
  }
}

module.exports = MarkdownReporter;
