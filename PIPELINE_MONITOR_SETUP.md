# Pipeline Monitor Integration Setup

## Issue
The CI/CD workflows are running successfully, but they're not syncing to your pipeline monitor at `https://pipeline.shuakipie.dev/` because the webhook secret is missing.

## Solution: Configure GitHub Secret

### Step 1: Get Your Webhook URL
You need to obtain the webhook URL from your pipeline monitor application.

**Option A: If your monitor has an API endpoint**
- Example: `https://pipeline.shuakipie.dev/api/webhook/github`
- Example: `https://pipeline.shuakipie.dev/webhooks/ci`

**Option B: If you're using a service like Webhook.site for testing**
- Go to https://webhook.site
- Copy the unique URL
- Use it for testing

### Step 2: Add the Secret to GitHub

1. **Go to your GitHub repository:**
   - https://github.com/shuakipie87/influencer-marketing-dashboard-working

2. **Navigate to Settings:**
   - Click on "Settings" tab
   - Click "Secrets and variables" → "Actions"

3. **Create New Repository Secret:**
   - Click "New repository secret"
   - **Name:** `MONITOR_WEBHOOK_URL`
   - **Secret:** Paste your webhook URL
   - Click "Add secret"

### Step 3: Test the Integration

After adding the secret, trigger a test workflow:

```bash
# Method 1: Push a small change
git checkout main
git pull
echo "# Test" >> README.md
git add README.md
git commit -m "test: Trigger pipeline monitor sync"
git push origin main
```

```bash
# Method 2: Re-run existing workflow
# Go to: https://github.com/shuakipie87/influencer-marketing-dashboard-working/actions
# Select any completed workflow
# Click "Re-run all jobs"
```

---

## Understanding the Workflow

The `monitor-sync.yml` workflow:

1. **Triggers automatically** after CI Pipeline or PR Check completes
2. **Checks for secret** - Only runs if `MONITOR_WEBHOOK_URL` is set
3. **Sends workflow data** via HTTP POST to your monitor
4. **Includes:**
   - Workflow name and status
   - Run ID and number
   - Branch and commit SHA
   - Actor (who triggered it)
   - Timestamps

---

## Expected Payload Format

Your pipeline monitor should expect this JSON payload:

```json
{
  "event": "workflow_run",
  "workflow": "CI Pipeline",
  "status": "success",
  "run_id": 123456789,
  "run_number": 42,
  "head_branch": "main",
  "head_sha": "abc123...",
  "actor": "shuakipie87",
  "repository": "shuakipie87/influencer-marketing-dashboard-working",
  "html_url": "https://github.com/.../actions/runs/123456789",
  "created_at": "2026-02-16T...",
  "updated_at": "2026-02-16T..."
}
```

---

## Alternative: Manual Webhook Configuration

If you don't have a webhook endpoint yet, you can:

### Option 1: Use GitHub Webhooks Instead
1. Go to Settings → Webhooks
2. Add webhook pointing to your monitor
3. Select events: Workflow runs, Check runs, Pull requests
4. Your monitor will receive all events

### Option 2: Modify the Workflow
If you want to send data to a different service, update `.github/workflows/monitor-sync.yml`:

```yaml
- name: Send to Custom Service
  run: |
    # Your custom integration here
    echo "Workflow: ${{ github.event.workflow_run.name }}"
    echo "Status: ${{ github.event.workflow_run.conclusion }}"
```

---

## Troubleshooting

### Check if secret exists:
- Go to repository Settings → Secrets and variables → Actions
- Look for `MONITOR_WEBHOOK_URL` in the list

### Check workflow runs:
- Go to: https://github.com/shuakipie87/influencer-marketing-dashboard-working/actions
- Look for "Monitor Sync" workflows
- If you see "Skipped", the secret isn't configured

### Test webhook manually:
```bash
curl -X POST "YOUR_WEBHOOK_URL" \
  -H "Content-Type: application/json" \
  -d '{
    "event": "test",
    "workflow": "Manual Test",
    "status": "success"
  }'
```

---

## Quick Setup Checklist

- [ ] Obtain webhook URL from pipeline monitor
- [ ] Add `MONITOR_WEBHOOK_URL` secret to GitHub
- [ ] Trigger a workflow (push or re-run)
- [ ] Verify data appears in https://pipeline.shuakipie.dev/
- [ ] Check GitHub Actions logs for any errors

---

## Need Help?

If you need assistance:
1. What is the structure of your pipeline monitor at `pipeline.shuakipie.dev`?
2. Does it have a webhook endpoint already?
3. Or do you need to create one?
