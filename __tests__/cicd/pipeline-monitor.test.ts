/**
 * Pipeline Monitor Structure & Configuration Tests
 *
 * Validates that the pipeline-monitor app has the correct file structure,
 * dynamic configuration model, API routes, and required dependencies.
 */
import fs from "fs";
import path from "path";

const MONITOR_DIR = path.join(process.cwd(), "pipeline-monitor");
const SRC_DIR = path.join(MONITOR_DIR, "src");

function fileExists(...segments: string[]): boolean {
  return fs.existsSync(path.join(MONITOR_DIR, ...segments));
}

function readFile(...segments: string[]): string {
  return fs.readFileSync(path.join(MONITOR_DIR, ...segments), "utf-8");
}

describe("Pipeline Monitor - File Structure", () => {
  it("has the pipeline-monitor directory", () => {
    expect(fs.existsSync(MONITOR_DIR)).toBe(true);
  });

  it("has package.json with required dependencies", () => {
    const pkg = JSON.parse(readFile("package.json"));
    expect(pkg.dependencies).toHaveProperty("next");
    expect(pkg.dependencies).toHaveProperty("@prisma/client");
    expect(pkg.dependencies).toHaveProperty("@octokit/rest");
    expect(pkg.dependencies).toHaveProperty("recharts");
  });

  it("has Prisma schema", () => {
    expect(fileExists("prisma", "schema.prisma")).toBe(true);
  });

  it("has all required API routes", () => {
    expect(fileExists("src", "app", "api", "webhooks", "github", "route.ts")).toBe(true);
    expect(fileExists("src", "app", "api", "pipelines", "route.ts")).toBe(true);
    expect(fileExists("src", "app", "api", "metrics", "route.ts")).toBe(true);
    expect(fileExists("src", "app", "api", "health", "route.ts")).toBe(true);
    expect(fileExists("src", "app", "api", "settings", "route.ts")).toBe(true);
  });

  it("has all required pages", () => {
    expect(fileExists("src", "app", "page.tsx")).toBe(true);
    expect(fileExists("src", "app", "pipelines", "page.tsx")).toBe(true);
    expect(fileExists("src", "app", "analytics", "page.tsx")).toBe(true);
    expect(fileExists("src", "app", "settings", "page.tsx")).toBe(true);
  });

  it("has all required lib modules", () => {
    expect(fileExists("src", "lib", "prisma.ts")).toBe(true);
    expect(fileExists("src", "lib", "github.ts")).toBe(true);
    expect(fileExists("src", "lib", "metrics.ts")).toBe(true);
    expect(fileExists("src", "lib", "config.ts")).toBe(true);
    expect(fileExists("src", "lib", "discord.ts")).toBe(true);
    expect(fileExists("src", "lib", "sse.ts")).toBe(true);
  });
});

describe("Pipeline Monitor - Dynamic Configuration", () => {
  let schema: string;

  beforeAll(() => {
    schema = readFile("prisma", "schema.prisma");
  });

  it("Prisma schema has ProjectConfig model", () => {
    expect(schema).toContain("model ProjectConfig");
  });

  it("ProjectConfig stores GitHub owner and repo", () => {
    expect(schema).toContain("githubOwner");
    expect(schema).toContain("githubRepo");
  });

  it("ProjectConfig stores credentials", () => {
    expect(schema).toContain("githubToken");
    expect(schema).toContain("webhookSecret");
    expect(schema).toContain("discordWebhookUrl");
  });

  it("ProjectConfig stores notification preferences", () => {
    expect(schema).toContain("notifyFailures");
    expect(schema).toContain("notifyDeployments");
    expect(schema).toContain("notifySecurityAlerts");
  });

  it("ProjectConfig uses a singleton pattern with default id", () => {
    expect(schema).toMatch(/@id\s+@default\("default"\)/);
  });
});

describe("Pipeline Monitor - Settings API", () => {
  let settingsRoute: string;

  beforeAll(() => {
    settingsRoute = readFile("src", "app", "api", "settings", "route.ts");
  });

  it("exports GET handler", () => {
    expect(settingsRoute).toMatch(/export\s+async\s+function\s+GET/);
  });

  it("exports PUT handler", () => {
    expect(settingsRoute).toMatch(/export\s+async\s+function\s+PUT/);
  });

  it("masks sensitive token fields in GET response", () => {
    expect(settingsRoute).toContain("'••••••••'");
  });

  it("does not overwrite tokens with masked placeholders", () => {
    expect(settingsRoute).toContain("startsWith('••••')");
  });

  it("uses getProjectConfig for loading", () => {
    expect(settingsRoute).toContain("getProjectConfig");
  });

  it("uses updateProjectConfig for saving", () => {
    expect(settingsRoute).toContain("updateProjectConfig");
  });
});

describe("Pipeline Monitor - Config Utility", () => {
  let configLib: string;

  beforeAll(() => {
    configLib = readFile("src", "lib", "config.ts");
  });

  it("exports getProjectConfig function", () => {
    expect(configLib).toMatch(/export\s+async\s+function\s+getProjectConfig/);
  });

  it("exports updateProjectConfig function", () => {
    expect(configLib).toMatch(/export\s+async\s+function\s+updateProjectConfig/);
  });

  it("falls back to environment variables", () => {
    expect(configLib).toContain("process.env.GITHUB_OWNER");
    expect(configLib).toContain("process.env.GITHUB_REPO");
    expect(configLib).toContain("process.env.GITHUB_TOKEN");
  });

  it("creates default config row if none exists", () => {
    expect(configLib).toContain("prisma.projectConfig.create");
  });

  it("exports ProjectSettings interface", () => {
    expect(configLib).toContain("export interface ProjectSettings");
  });
});

describe("Pipeline Monitor - GitHub Lib (Dynamic)", () => {
  let githubLib: string;

  beforeAll(() => {
    githubLib = readFile("src", "lib", "github.ts");
  });

  it("imports getProjectConfig for dynamic configuration", () => {
    expect(githubLib).toContain("getProjectConfig");
  });

  it("does NOT contain hardcoded owner/repo values", () => {
    expect(githubLib).not.toContain("shuakipie87");
    expect(githubLib).not.toContain("inventory-flying");
  });

  it("creates Octokit client dynamically from config", () => {
    expect(githubLib).toContain("getClient");
    expect(githubLib).toContain("new Octokit");
  });

  it("exports standard GitHub API functions", () => {
    expect(githubLib).toContain("getWorkflowRuns");
    expect(githubLib).toContain("getWorkflowRun");
    expect(githubLib).toContain("getWorkflowJobs");
    expect(githubLib).toContain("getRepoInfo");
  });
});

describe("Pipeline Monitor - Webhook Route (Dynamic)", () => {
  let webhookRoute: string;

  beforeAll(() => {
    webhookRoute = readFile("src", "app", "api", "webhooks", "github", "route.ts");
  });

  it("imports getProjectConfig", () => {
    expect(webhookRoute).toContain("getProjectConfig");
  });

  it("uses async verifySignature that reads config from DB", () => {
    expect(webhookRoute).toMatch(/async\s+function\s+verifySignature/);
    expect(webhookRoute).toContain("cfg.webhookSecret");
  });

  it("falls back to env variable for webhook secret", () => {
    expect(webhookRoute).toContain("process.env.GITHUB_WEBHOOK_SECRET");
  });

  it("handles workflow_run events", () => {
    expect(webhookRoute).toContain("workflow_run");
  });

  it("handles workflow_job events", () => {
    expect(webhookRoute).toContain("workflow_job");
  });

  it("handles pull_request events", () => {
    expect(webhookRoute).toContain("pull_request");
  });

  it("broadcasts SSE events for real-time updates", () => {
    expect(webhookRoute).toContain("sseManager.broadcast");
  });
});

describe("Pipeline Monitor - Settings Page", () => {
  let settingsPage: string;

  beforeAll(() => {
    settingsPage = readFile("src", "app", "settings", "page.tsx");
  });

  it("is a client component", () => {
    expect(settingsPage).toMatch(/^'use client'/);
  });

  it("has a Save button", () => {
    expect(settingsPage).toContain("Save Settings");
  });

  it("tracks dirty state for unsaved changes", () => {
    expect(settingsPage).toContain("dirty");
    expect(settingsPage).toContain("setDirty");
  });

  it("shows loading state", () => {
    expect(settingsPage).toContain("Loading settings");
  });

  it("shows error state", () => {
    expect(settingsPage).toContain("AlertCircle");
    expect(settingsPage).toContain("setError");
  });

  it("shows saved confirmation", () => {
    expect(settingsPage).toContain("Saved!");
  });

  it("does NOT contain hardcoded owner/repo values", () => {
    expect(settingsPage).not.toContain("shuakipie87");
    expect(settingsPage).not.toContain("inventory-flying");
  });

  it("fetches settings from API on mount", () => {
    expect(settingsPage).toContain("fetch('/api/settings')");
  });

  it("sends PUT request to save", () => {
    expect(settingsPage).toContain("method: 'PUT'");
  });

  it("has a sticky bottom save bar for long pages", () => {
    expect(settingsPage).toContain("sticky bottom");
  });
});

describe("Pipeline Monitor - Sidebar (Dynamic)", () => {
  let sidebar: string;

  beforeAll(() => {
    sidebar = readFile("src", "components", "ui", "sidebar.tsx");
  });

  it("fetches repo name from settings API", () => {
    expect(sidebar).toContain("fetch('/api/settings')");
  });

  it("displays dynamic repo name", () => {
    expect(sidebar).toContain("repoName");
  });

  it("shows fallback text when no repo is configured", () => {
    expect(sidebar).toContain("No repo configured");
  });

  it("does NOT contain hardcoded repo name", () => {
    expect(sidebar).not.toContain("inventory-flying");
  });
});

describe("Pipeline Monitor - Dashboard Page (Dynamic)", () => {
  let dashboard: string;

  beforeAll(() => {
    dashboard = readFile("src", "app", "page.tsx");
  });

  it("imports getProjectConfig", () => {
    expect(dashboard).toContain("getProjectConfig");
  });

  it("uses dynamic repo name in subtitle", () => {
    expect(dashboard).toContain("cfg.githubRepo");
  });

  it("does NOT contain hardcoded repo name", () => {
    expect(dashboard).not.toContain("inventory-flying");
  });
});
