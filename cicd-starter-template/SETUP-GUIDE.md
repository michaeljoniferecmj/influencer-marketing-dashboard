# CI/CD Starter Template - Quick Setup

## What's inside

```
.github/
├── workflows/
│   ├── ci.yml                  # Lint → Test → Build (on push/PR)
│   ├── cd.yml                  # Build → Staging → Smoke → Production (on push to main)
│   ├── pr-check.yml            # Code quality + coverage + security (on PR)
│   ├── security.yml            # Weekly security scans (CodeQL + audit + secrets)
│   ├── release.yml             # Auto changelog + GitHub Release (on tag v*)
│   ├── monitor-sync.yml        # Sends all workflow data to Pipeline Monitor
│   └── auto-merge-dependabot.yml  # Auto-merge minor/patch dependency updates
├── dependabot.yml              # Weekly dependency + actions updates
├── pull_request_template.md    # PR checklist template
└── CODEOWNERS                  # Code ownership rules
```

## Step-by-step for a new project

### Step 1: Copy .github into your project

Copy the entire `.github` folder into your project root.

### Step 2: Your project needs these npm scripts

Make sure your `package.json` has these scripts:

```json
{
  "scripts": {
    "dev": "...",
    "build": "...",
    "test": "...",
    "test:coverage": "...",
    "lint": "...",
    "format:check": "..."
  }
}
```

### Step 3: Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit with CI/CD"
git remote add origin https://github.com/YOUR_USER/YOUR_REPO.git
git branch -M main
git push -u origin main
```

### Step 4: Add secrets on GitHub

Go to: `https://github.com/YOUR_USER/YOUR_REPO/settings/secrets/actions`

| Secret                | Value                             | Required? |
| --------------------- | --------------------------------- | --------- |
| `MONITOR_WEBHOOK_URL` | Your pipeline-monitor webhook URL | Optional  |

> `GITHUB_TOKEN` is provided automatically by GitHub Actions.

### Step 5: Create environments on GitHub

Go to: `https://github.com/YOUR_USER/YOUR_REPO/settings/environments`

1. Create `staging` (no protection needed)
2. Create `production` (add yourself as required reviewer)

### Step 6: Deploy your Pipeline Monitor on Coolify

1. Create a new Coolify app from the pipeline-monitor repo
2. Set these env vars:
   - `GITHUB_OWNER` = your GitHub username/org
   - `GITHUB_REPO` = your repo name
   - `GITHUB_TOKEN` = your PAT
3. After deploy, copy the webhook URL
4. Add it as `MONITOR_WEBHOOK_URL` secret in Step 4

### Step 7: Add GitHub webhook (for real-time updates)

Go to: `https://github.com/YOUR_USER/YOUR_REPO/settings/hooks`

1. Payload URL: `https://your-monitor.coolify.app/api/webhooks/github`
2. Content type: `application/json`
3. Secret: same as your `GITHUB_WEBHOOK_SECRET` env var
4. Events: Workflow runs, Workflow jobs

### Step 8: Test it

```bash
git checkout -b test/ci-pipeline
echo "// test" >> src/index.ts
git add . && git commit -m "test: verify CI/CD pipeline"
git push origin test/ci-pipeline
```

Create a PR on GitHub and watch the workflows run!
