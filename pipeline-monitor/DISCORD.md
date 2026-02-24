# Discord Integration Guide

This guide will walk you through setting up Discord notifications for your CI/CD pipeline, including Pull Request notifications, workflow run updates, and deployment alerts.

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Create Discord Webhook](#create-discord-webhook)
3. [Configure Environment Variables](#configure-environment-variables)
4. [Integrate with GitHub Webhooks](#integrate-with-github-webhooks)
5. [Test Your Integration](#test-your-integration)
6. [Notification Types](#notification-types)
7. [Customization Options](#customization-options)
8. [Troubleshooting](#troubleshooting)

---

## Prerequisites

Before you begin, make sure you have:

- A Discord server where you have **Manage Webhooks** permission
- Access to your repository's GitHub webhook settings
- The pipeline monitoring dashboard deployed and running

---

## 1. Create Discord Webhook

### Step 1: Open Discord Server Settings

1. Open Discord and navigate to your server
2. Right-click on the channel where you want to receive notifications
3. Click **Edit Channel** (or click the gear icon)

### Step 2: Create the Webhook

1. In the channel settings, click on **Integrations** in the left sidebar
2. Click **Create Webhook** (or **View Webhooks** if you already have some)
3. Click **New Webhook**
4. Configure your webhook:
   - **Name**: `GitHub CI/CD Bot` (or any name you prefer)
   - **Channel**: Select the channel for notifications
   - **Avatar**: Optionally upload an avatar image

### Step 3: Copy the Webhook URL

1. Click **Copy Webhook URL**
2. Save this URL securely - you'll need it in the next step
3. Click **Save Changes**

The webhook URL should look like:
```
https://discord.com/api/webhooks/123456789012345678/AbCdEfGhIjKlMnOpQrStUvWxYz1234567890-_ABCDEFGHIJKLMNOP
```

---

## 2. Configure Environment Variables

### For Local Development

Add the Discord webhook URL to your `.env.local` file:

```bash
# .env.local or .env
DISCORD_WEBHOOK_URL="https://discord.com/api/webhooks/YOUR_WEBHOOK_ID/YOUR_WEBHOOK_TOKEN"
```

### For Production (Vercel)

1. Go to your Vercel project dashboard
2. Click **Settings** → **Environment Variables**
3. Add a new environment variable:
   - **Key**: `DISCORD_WEBHOOK_URL`
   - **Value**: Your Discord webhook URL
   - **Environment**: Production (or all environments)
4. Click **Save**
5. Redeploy your application for changes to take effect

### For Production (Coolify/Docker)

Add the environment variable to your `deploy/.env.coolify` file:

```bash
DISCORD_WEBHOOK_URL=https://discord.com/api/webhooks/YOUR_WEBHOOK_ID/YOUR_WEBHOOK_TOKEN
```

Or add it directly in Coolify UI:
1. Open your application in Coolify
2. Go to **Environment Variables**
3. Add `DISCORD_WEBHOOK_URL` with your webhook URL
4. Restart the application

---

## 3. Integrate with GitHub Webhooks

The Discord notifications are automatically triggered by GitHub webhooks. Here's how to set them up:

### Step 1: Configure GitHub Webhook

1. Go to your GitHub repository
2. Click **Settings** → **Webhooks** → **Add webhook**
3. Configure the webhook:
   - **Payload URL**: `https://your-dashboard-url.com/api/webhooks/github`
   - **Content type**: `application/json`
   - **Secret**: Use the same secret as `GITHUB_WEBHOOK_SECRET` in your env
   - **SSL verification**: Enable SSL verification
   - **Which events**: Select individual events:
     - ✅ Pull requests
     - ✅ Workflow runs
     - ✅ Workflow jobs
     - ✅ Push (optional)

4. Click **Add webhook**

### Step 2: Update Webhook Handler

The webhook handler has been updated to send Discord notifications. The integration is in:
- `src/app/api/webhooks/github/route.ts` - Main webhook handler
- `src/lib/discord.ts` - Discord notification functions

---

## 4. Test Your Integration

### Test 1: Create a Pull Request

1. Create a new branch in your repository:
   ```bash
   git checkout -b test/discord-notification
   ```

2. Make a small change and push:
   ```bash
   echo "# Test" >> test.md
   git add test.md
   git commit -m "test: Discord notification"
   git push origin test/discord-notification
   ```

3. Create a Pull Request on GitHub

4. Check your Discord channel - you should see a notification like:

   ```
   📝 New Pull Request Opened
   PR #123: test: Discord notification
   👤 Author: your-username
   🔀 Branch: test/discord-notification → main
   📦 Repository: owner/repo
   ```

### Test 2: Workflow Run Completion

1. Push a commit that triggers a GitHub Action workflow
2. Wait for the workflow to complete
3. Check Discord for a workflow completion notification:

   ```
   ✅ CI/CD Pipeline
   📊 Status: ✅ Success
   🌿 Branch: main
   ⏱️ Duration: 2m 34s
   📝 Commit: abc1234
   ```

### Test 3: Manual Test (Optional)

Create a test script to verify Discord integration:

```typescript
// test-discord.ts
import { notifyPullRequest } from './src/lib/discord';

notifyPullRequest({
  action: 'opened',
  prNumber: 1,
  prTitle: 'Test Discord Integration',
  prUrl: 'https://github.com/owner/repo/pull/1',
  author: 'test-user',
  branch: 'feature/discord',
  baseBranch: 'main',
  repository: 'owner/repo',
  description: 'This is a test notification',
});
```

Run with:
```bash
npx tsx test-discord.ts
```

---

## 5. Notification Types

### Pull Request Notifications

Automatically sent when:
- ✅ PR is **opened**
- ✅ PR is **merged**
- ✅ PR is **closed**
- ✅ PR is **reopened**

**Includes:**
- PR number and title
- Author name and avatar
- Source and target branches
- Repository name
- PR description (truncated to 200 chars)

### Workflow Run Notifications

Sent when workflows complete or fail:
- ✅ Workflow **completed** (success)
- ❌ Workflow **failed**
- ⚠️ Workflow **cancelled**

**Includes:**
- Workflow name
- Status and conclusion
- Branch name
- Duration
- Associated PR (if any)
- Commit SHA
- Trigger event type

### Deployment Notifications

Sent for deployment events:
- 🚀 Deployment **started**
- ✅ Deployment **successful**
- ❌ Deployment **failed**

**Includes:**
- Environment name
- Status
- Version/tag
- Deployed by (username)
- Deployment URL

---

## 6. Customization Options

### Customize Bot Name and Avatar

In `src/lib/discord.ts`, modify the webhook payload:

```typescript
await sendDiscordWebhook({
  username: 'Your Custom Bot Name',
  avatar_url: 'https://your-avatar-url.com/avatar.png',
  embeds: [embed],
});
```

### Customize Colors

Edit the `getStatusColor()` function in `src/lib/discord.ts`:

```typescript
function getStatusColor(status: string, conclusion?: string | null): number {
  if (conclusion === 'success') return 0x00ff00; // Bright green
  if (conclusion === 'failure') return 0xff0000; // Bright red
  // ... customize other colors
}
```

### Filter Notifications

To only send notifications for specific events, modify the conditions in `src/app/api/webhooks/github/route.ts`:

```typescript
// Only notify for failures
if (conclusion === 'failure') {
  await notifyWorkflowRun(data);
}

// Only notify for main branch
if (branch === 'main') {
  await notifyWorkflowRun(data);
}
```

### Multiple Discord Channels

To send different notifications to different channels, use multiple webhook URLs:

```bash
# .env
DISCORD_WEBHOOK_PR=https://discord.com/api/webhooks/.../pr-channel
DISCORD_WEBHOOK_DEPLOYS=https://discord.com/api/webhooks/.../deploy-channel
DISCORD_WEBHOOK_FAILURES=https://discord.com/api/webhooks/.../alerts-channel
```

Then update the notification functions to use the appropriate webhook.

---

## 7. Troubleshooting

### No Notifications Appearing

**Check 1: Webhook URL is Set**
```bash
# Verify environment variable
echo $DISCORD_WEBHOOK_URL
```

**Check 2: Webhook is Valid**
Test with curl:
```bash
curl -H "Content-Type: application/json" \
  -d '{"content": "Test message"}' \
  "YOUR_DISCORD_WEBHOOK_URL"
```

**Check 3: GitHub Webhook is Configured**
- Go to GitHub repository → Settings → Webhooks
- Check recent deliveries for errors
- Verify the webhook URL is correct

**Check 4: Check Application Logs**
```bash
# For Vercel
vercel logs

# For Docker/Coolify
docker logs your-container-name

# Look for Discord-related errors
```

### Notifications Are Delayed

- Discord webhooks may have rate limits (30 messages per 60 seconds per webhook)
- Consider implementing a queue system for high-volume notifications
- Use different webhooks for different notification types

### Incomplete Notifications

- Check that all required data is being passed from GitHub webhooks
- Verify webhook signature is valid
- Check for errors in the webhook processing logs

### Format Issues

- Ensure embed descriptions don't exceed 4096 characters
- Field values must be under 1024 characters
- Maximum 25 fields per embed
- Maximum 10 embeds per message

### Permission Errors

If you see "Missing Access" errors:
1. Verify you have "Manage Webhooks" permission in the Discord server
2. Check that the webhook hasn't been deleted
3. Regenerate the webhook if necessary

---

## 8. Advanced Configuration

### Rate Limiting

Implement rate limiting to avoid hitting Discord's limits:

```typescript
// src/lib/discord.ts
const notificationQueue: Array<() => Promise<void>> = [];
let isProcessing = false;

async function processQueue() {
  if (isProcessing || notificationQueue.length === 0) return;
  
  isProcessing = true;
  while (notificationQueue.length > 0) {
    const notification = notificationQueue.shift();
    if (notification) {
      await notification();
      await new Promise(resolve => setTimeout(resolve, 2000)); // 2s delay
    }
  }
  isProcessing = false;
}
```

### Rich Embeds

Add more information to embeds:

```typescript
const embed: DiscordEmbed = {
  // ... existing fields
  thumbnail: {
    url: 'https://your-logo.com/logo.png'
  },
  image: {
    url: 'https://chart-url.com/build-graph.png'
  },
  fields: [
    // ... existing fields
    {
      name: '📈 Test Coverage',
      value: '87.5%',
      inline: true,
    }
  ]
};
```

### Mentions and Alerts

Mention users or roles for important notifications:

```typescript
await sendDiscordWebhook({
  content: '<@&ROLE_ID> Deployment failed!', // Mention a role
  username: 'GitHub CI/CD Bot',
  embeds: [embed],
});
```

To get role IDs: Enable Developer Mode in Discord → Right-click role → Copy ID

---

## Example Notifications

### Pull Request Opened
![PR Notification Example](https://via.placeholder.com/500x150/3b82f6/ffffff?text=PR+Opened)

### Workflow Success
![Success Notification Example](https://via.placeholder.com/500x150/10b981/ffffff?text=Workflow+Success)

### Deployment Failed
![Failure Notification Example](https://via.placeholder.com/500x150/ef4444/ffffff?text=Deployment+Failed)

---

## Security Best Practices

1. **Never commit webhook URLs to version control**
   - Always use environment variables
   - Add `.env*` to `.gitignore`

2. **Regenerate webhooks if exposed**
   - Delete the old webhook in Discord
   - Create a new one and update environment variables

3. **Use different webhooks for different environments**
   - Separate webhooks for dev, staging, and production
   - Easier to track and debug issues

4. **Monitor webhook usage**
   - Check Discord audit logs regularly
   - Set up alerts for unusual activity

---

## Additional Resources

- [Discord Webhooks Documentation](https://discord.com/developers/docs/resources/webhook)
- [GitHub Webhooks Documentation](https://docs.github.com/en/webhooks)
- [Discord Embed Visualizer](https://discohook.org/) - Test embed appearance

---

## Support

If you encounter issues:

1. Check the [Troubleshooting](#troubleshooting) section
2. Review application logs for errors
3. Test the webhook URL manually with curl
4. Verify all environment variables are set correctly

For further assistance, check your CI/CD dashboard logs or create an issue in the repository.
