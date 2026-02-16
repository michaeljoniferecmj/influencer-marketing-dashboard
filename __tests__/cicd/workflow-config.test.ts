/**
 * CI/CD Workflow Configuration Tests
 *
 * Validates that all GitHub Actions workflow files exist, have correct
 * structure, and contain required jobs/steps for the CI/CD pipeline.
 */
import fs from "fs";
import path from "path";

const WORKFLOWS_DIR = path.join(process.cwd(), ".github", "workflows");

function readWorkflow(filename: string): string {
  return fs.readFileSync(path.join(WORKFLOWS_DIR, filename), "utf-8");
}

describe("CI/CD Workflow Files", () => {
  it("workflows directory exists", () => {
    expect(fs.existsSync(WORKFLOWS_DIR)).toBe(true);
  });

  it("all required workflow files are present", () => {
    const files = fs.readdirSync(WORKFLOWS_DIR);
    expect(files).toContain("ci.yml");
    expect(files).toContain("pr-check.yml");
    expect(files).toContain("monitor-sync.yml");
  });
});

describe("CI Pipeline (ci.yml)", () => {
  let content: string;

  beforeAll(() => {
    content = readWorkflow("ci.yml");
  });

  it("has the correct workflow name", () => {
    expect(content).toMatch(/^name:\s*CI Pipeline/m);
  });

  it("triggers on push to main and develop", () => {
    expect(content).toContain("branches: [main, develop]");
  });

  it("triggers on pull_request to main", () => {
    expect(content).toMatch(/pull_request:/);
  });

  it("uses concurrency to cancel in-progress runs", () => {
    expect(content).toContain("cancel-in-progress: true");
  });

  it("contains lint job", () => {
    expect(content).toMatch(/lint:/);
    expect(content).toContain("npm run lint");
  });

  it("contains test job that depends on lint", () => {
    expect(content).toMatch(/test:/);
    expect(content).toContain("npm run test");
    expect(content).toContain("needs: lint");
  });

  it("contains build job that depends on lint and test", () => {
    expect(content).toMatch(/build:/);
    expect(content).toContain("npm run build");
    expect(content).toContain("needs: [lint, test]");
  });

  it("contains security audit job", () => {
    expect(content).toMatch(/security:/);
    expect(content).toContain("npm audit");
  });

  it("uploads build artifacts", () => {
    expect(content).toContain("actions/upload-artifact@v4");
    expect(content).toContain("nextjs-build");
  });

  it("uses Node.js 20", () => {
    expect(content).toContain("node-version: 20");
  });

  it("sends webhook notifications to pipeline monitor", () => {
    expect(content).toContain("MONITOR_WEBHOOK_URL");
    expect(content).toContain("Notify Monitor");
  });

  it("sets proper permissions", () => {
    expect(content).toContain("contents: read");
  });
});

describe("PR Quality Check (pr-check.yml)", () => {
  let content: string;

  beforeAll(() => {
    content = readWorkflow("pr-check.yml");
  });

  it("has the correct workflow name", () => {
    expect(content).toMatch(/^name:\s*PR Quality Check/m);
  });

  it("triggers on PR events: opened, synchronize, reopened", () => {
    expect(content).toContain("opened");
    expect(content).toContain("synchronize");
    expect(content).toContain("reopened");
  });

  it("has write permissions for pull-requests (for comments)", () => {
    expect(content).toContain("pull-requests: write");
  });

  it("contains code-quality job", () => {
    expect(content).toMatch(/code-quality:/);
  });

  it("contains build-test job", () => {
    expect(content).toMatch(/build-test:/);
  });

  it("contains security-scan job", () => {
    expect(content).toMatch(/security-scan:/);
    expect(content).toContain("trufflehog");
  });

  it("contains pr-summary job that posts results", () => {
    expect(content).toMatch(/pr-summary:/);
    expect(content).toContain("actions/github-script@v7");
    expect(content).toContain("createComment");
  });

  it("pr-summary depends on all check jobs", () => {
    expect(content).toContain("needs: [code-quality, build-test, security-scan]");
  });

  it("pr-summary runs even if prior jobs fail", () => {
    expect(content).toContain("if: always()");
  });

  it("uses concurrency per PR number", () => {
    expect(content).toMatch(
      /group:\s*pr-\$\{\{\s*github\.event\.pull_request\.number\s*\}\}/,
    );
  });
});

describe("Monitor Sync (monitor-sync.yml)", () => {
  let content: string;

  beforeAll(() => {
    content = readWorkflow("monitor-sync.yml");
  });

  it("has the correct workflow name", () => {
    expect(content).toMatch(/^name:\s*Monitor Sync/m);
  });

  it("triggers on completion of CI Pipeline and PR Quality Check", () => {
    expect(content).toContain("CI Pipeline");
    expect(content).toContain("PR Quality Check");
    expect(content).toContain("completed");
  });

  it("sends workflow data to the monitor webhook", () => {
    expect(content).toContain("MONITOR_WEBHOOK_URL");
    expect(content).toContain("curl");
  });

  it("includes all required fields in webhook payload", () => {
    const requiredFields = [
      "event",
      "workflow",
      "status",
      "run_id",
      "head_branch",
      "head_sha",
      "actor",
      "repository",
      "html_url",
    ];
    for (const field of requiredFields) {
      // Fields appear as escaped quotes in YAML shell strings: \"field\"
      expect(content).toContain(`\\"${field}\\"`);
    }
  });

  it("fails gracefully if webhook is unavailable", () => {
    expect(content).toContain("|| echo");
  });
});
