/**
 * Webhook Integration Tests
 *
 * Tests webhook payload structures, monitor sync data format,
 * and notification payload consistency between CI workflows
 * and the pipeline-monitor webhook handler.
 */
import fs from "fs";
import path from "path";

const WORKFLOWS_DIR = path.join(process.cwd(), ".github", "workflows");

describe("CI Webhook Payloads", () => {
  let ciContent: string;

  beforeAll(() => {
    ciContent = fs.readFileSync(path.join(WORKFLOWS_DIR, "ci.yml"), "utf-8");
  });

  it("job_completed events include all required fields", () => {
    const requiredFields = [
      "event",
      "workflow",
      "job",
      "status",
      "run_id",
      "sha",
      "actor",
    ];
    for (const field of requiredFields) {
      // Fields are escaped in YAML shell strings: \"field\"
      expect(ciContent).toContain(`\\"${field}\\"`);
    }
  });

  it("lint job sends notification", () => {
    expect(ciContent).toContain('\\"job\\":\\"lint\\"');
  });

  it("test job sends notification", () => {
    expect(ciContent).toContain('\\"job\\":\\"test\\"');
  });

  it("build job sends workflow_completed event", () => {
    expect(ciContent).toContain('\\"event\\":\\"workflow_completed\\"');
  });

  it("notifications are conditional on MONITOR_WEBHOOK_URL", () => {
    expect(ciContent).toContain("env.MONITOR_WEBHOOK_URL != ''");
  });

  it("notifications use 'always()' to run even on failure", () => {
    const notifyBlocks = ciContent.match(/if:\s*always\(\)/g);
    expect(notifyBlocks).not.toBeNull();
    expect(notifyBlocks!.length).toBeGreaterThanOrEqual(3);
  });

  it("curl commands fail silently with || true", () => {
    const curlFallbacks = ciContent.match(/\|\|\s*true/g);
    expect(curlFallbacks).not.toBeNull();
    expect(curlFallbacks!.length).toBeGreaterThanOrEqual(3);
  });
});

describe("PR Check Webhook Payloads", () => {
  let prContent: string;

  beforeAll(() => {
    prContent = fs.readFileSync(
      path.join(WORKFLOWS_DIR, "pr-check.yml"),
      "utf-8",
    );
  });

  it("pr_check_completed event includes PR number", () => {
    expect(prContent).toContain('\\"pr_number\\"');
    expect(prContent).toContain("github.event.pull_request.number");
  });

  it("pr_check_completed event includes run metadata", () => {
    expect(prContent).toContain('\\"run_id\\"');
    expect(prContent).toContain('\\"sha\\"');
    expect(prContent).toContain('\\"actor\\"');
  });
});

describe("Monitor Sync Webhook Payloads", () => {
  let syncContent: string;

  beforeAll(() => {
    syncContent = fs.readFileSync(
      path.join(WORKFLOWS_DIR, "monitor-sync.yml"),
      "utf-8",
    );
  });

  it("workflow_run event includes complete run metadata", () => {
    const requiredFields = [
      "event",
      "workflow",
      "status",
      "run_id",
      "run_number",
      "head_branch",
      "head_sha",
      "actor",
      "repository",
      "html_url",
      "created_at",
      "updated_at",
    ];
    for (const field of requiredFields) {
      // Fields are escaped in YAML shell strings: \"field\"
      expect(syncContent).toContain(`\\"${field}\\"`);
    }
  });

  it("listens to both CI Pipeline and PR Quality Check completions", () => {
    expect(syncContent).toContain("CI Pipeline");
    expect(syncContent).toContain("PR Quality Check");
  });

  it("only runs when MONITOR_WEBHOOK_URL secret is set", () => {
    expect(syncContent).toContain("secrets.MONITOR_WEBHOOK_URL");
  });

  it("uses workflow_run trigger type completed", () => {
    expect(syncContent).toContain("types: [completed]");
  });
});

describe("Webhook Handler Compatibility", () => {
  let webhookRoute: string;

  beforeAll(() => {
    webhookRoute = fs.readFileSync(
      path.join(
        process.cwd(),
        "pipeline-monitor",
        "src",
        "app",
        "api",
        "webhooks",
        "github",
        "route.ts",
      ),
      "utf-8",
    );
  });

  it("handles workflow_run events sent by monitor-sync", () => {
    expect(webhookRoute).toContain("workflow_run");
  });

  it("handles workflow_jobs events", () => {
    expect(webhookRoute).toContain("workflow_job");
  });

  it("handles pull_request events", () => {
    expect(webhookRoute).toContain("pull_request");
  });

  it("handles deployment events", () => {
    expect(webhookRoute).toContain("deployment_stage");
    expect(webhookRoute).toContain("deployment_completed");
  });

  it("handles job_completed events sent by CI pipeline", () => {
    expect(webhookRoute).toContain("job_completed");
  });

  it("verifies webhook signature using HMAC-SHA256", () => {
    expect(webhookRoute).toContain("createHmac");
    expect(webhookRoute).toContain("sha256");
    expect(webhookRoute).toContain("timingSafeEqual");
  });

  it("logs all incoming webhooks", () => {
    expect(webhookRoute).toContain("webhookLog.create");
  });

  it("broadcasts real-time updates via SSE", () => {
    expect(webhookRoute).toContain("sseManager.broadcast");
    expect(webhookRoute).toContain("pipeline_update");
    expect(webhookRoute).toContain("stages_update");
  });

  it("sends Discord notifications for completed workflows", () => {
    expect(webhookRoute).toContain("notifyWorkflowRun");
  });

  it("sends Discord notifications for pull requests", () => {
    expect(webhookRoute).toContain("notifyPullRequest");
  });
});

describe("Pipeline Event Flow (End-to-End Path)", () => {
  it("CI workflow -> monitor-sync -> webhook handler path exists", () => {
    // CI Pipeline triggers monitor-sync on completion
    const syncContent = fs.readFileSync(
      path.join(WORKFLOWS_DIR, "monitor-sync.yml"),
      "utf-8",
    );
    expect(syncContent).toContain("CI Pipeline");
    expect(syncContent).toContain("workflow_run");

    // monitor-sync sends data to webhook URL
    expect(syncContent).toContain("MONITOR_WEBHOOK_URL");
    expect(syncContent).toContain("curl");

    // webhook handler processes workflow_run events
    const webhookRoute = fs.readFileSync(
      path.join(
        process.cwd(),
        "pipeline-monitor",
        "src",
        "app",
        "api",
        "webhooks",
        "github",
        "route.ts",
      ),
      "utf-8",
    );
    expect(webhookRoute).toContain("handleWorkflowRun");
  });

  it("PR check -> monitor-sync -> webhook handler path exists", () => {
    const syncContent = fs.readFileSync(
      path.join(WORKFLOWS_DIR, "monitor-sync.yml"),
      "utf-8",
    );
    expect(syncContent).toContain("PR Quality Check");

    const webhookRoute = fs.readFileSync(
      path.join(
        process.cwd(),
        "pipeline-monitor",
        "src",
        "app",
        "api",
        "webhooks",
        "github",
        "route.ts",
      ),
      "utf-8",
    );
    expect(webhookRoute).toContain("handleWorkflowRun");
    expect(webhookRoute).toContain("handlePullRequest");
  });

  it("all notification events have graceful failure handling", () => {
    const ciContent = fs.readFileSync(
      path.join(WORKFLOWS_DIR, "ci.yml"),
      "utf-8",
    );
    const prContent = fs.readFileSync(
      path.join(WORKFLOWS_DIR, "pr-check.yml"),
      "utf-8",
    );
    const syncContent = fs.readFileSync(
      path.join(WORKFLOWS_DIR, "monitor-sync.yml"),
      "utf-8",
    );

    // All curl commands should fail silently
    expect(ciContent).toContain("|| true");
    expect(prContent).toContain("|| true");
    expect(syncContent).toContain("|| echo");
  });
});
