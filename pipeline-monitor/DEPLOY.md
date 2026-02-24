# Coolify Docker Deployment Guide

Step-by-step guide to deploy the **CI/CD Pipeline Monitor** on [Coolify](https://coolify.io) using Docker.

---

## Prerequisites

- A running Coolify instance (self-hosted or cloud)
- A GitHub account with a repository you want to monitor
- A GitHub Personal Access Token (PAT)
- Your pipeline-monitor code pushed to a Git repository

---

## Step 1: Push Your Code to a Git Repository

Make sure the `pipeline-monitor` folder (including the `Dockerfile`, `deploy/` folder, and all source code) is pushed to a GitHub, GitLab, or any Git provider connected to your Coolify instance.

Your repository structure should look like:

```
pipeline-monitor/
  Dockerfile
  deploy/
    docker-compose.coolify.yml
    entrypoint.sh
  prisma/
  src/
  package.json
  next.config.js
  ...
```

---

## Step 2: Create a New Project in Coolify

1. Log in to your Coolify dashboard
2. Click **"+ Add New Resource"** or go to **Projects > New Project**
3. Give it a name (e.g., `pipeline-monitor`)

---

## Step 3: Add a New Application

1. Inside your project, click **"+ New"** > **"Application"**
2. Select your Git provider (GitHub, GitLab, etc.)
3. Choose the repository containing your pipeline-monitor code
4. Set the **branch** to `main` (or your deployment branch)

---

## Step 4: Configure Build Settings

In the application settings, configure the following:

| Setting | Value |
|---------|-------|
| **Build Pack** | `Docker Compose` |
| **Docker Compose File** | `deploy/docker-compose.coolify.yml` |
| **Base Directory** | `/` (root of the repo, or the path to `pipeline-monitor/` if it's in a monorepo) |

### If using Dockerfile directly (alternative):

| Setting | Value |
|---------|-------|
| **Build Pack** | `Dockerfile` |
| **Dockerfile Location** | `Dockerfile` |
| **Base Directory** | `/` (or path to `pipeline-monitor/`) |

---

## Step 5: Set Environment Variables

Go to the **"Environment Variables"** tab in your Coolify application and add each variable below.

### Required Variables

| Variable | Value | Description |
|----------|-------|-------------|
| `GITHUB_TOKEN` | `ghp_xxxxxxxxxxxx` | GitHub Personal Access Token with `repo` and `actions` scopes. [Generate one here](https://github.com/settings/tokens/new?scopes=repo,actions) |
| `GITHUB_WEBHOOK_SECRET` | `your-random-secret` | A random string used to verify incoming GitHub webhooks. Generate with: `openssl rand -hex 32` |
| `GITHUB_OWNER` | `your-github-username` | The owner of the repository to monitor (user or org) |
| `GITHUB_REPO` | `your-repo-name` | The name of the repository to monitor |
| `NEXTAUTH_SECRET` | `your-random-secret` | A random secret for session encryption. Generate with: `openssl rand -base64 32` |
| `NEXT_PUBLIC_APP_URL` | `https://pipeline.yourdomain.com` | The public URL where your app will be accessible (set by Coolify domain) |

### Optional Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `API_TOKEN` | _(empty)_ | Optional token to protect API endpoints. If set, requests must include `Authorization: Bearer <token>` |
| `AUTO_SEED` | `false` | Set to `true` to automatically seed sample data on first run (useful for demos) |
| `DATABASE_URL` | `file:/app/data/pipeline.db` | SQLite database path. **Do not change** unless you know what you're doing -- the entrypoint script sets this automatically |
| `PORT` | `3001` | Internal port the app runs on. Usually no need to change |

### How to Generate Secrets

Run these commands on your local machine or server terminal:

```bash
# Generate GITHUB_WEBHOOK_SECRET
openssl rand -hex 32

# Generate NEXTAUTH_SECRET
openssl rand -base64 32

# Generate API_TOKEN (optional)
openssl rand -hex 20
```

---

## Step 6: Configure Domain & Network

1. In the Coolify app settings, go to **"Domain"** or **"Network"**
2. Set your domain (e.g., `pipeline.yourdomain.com`)
3. Coolify will auto-provision an SSL certificate via Let's Encrypt
4. The internal container port is **3001** -- Coolify will proxy to it automatically

Make sure the `NEXT_PUBLIC_APP_URL` env variable matches your domain:
```
https://pipeline.yourdomain.com
```

---

## Step 7: Configure Persistent Storage

The app uses SQLite, so the database file must survive container restarts.

The `docker-compose.coolify.yml` already defines a named volume:

```yaml
volumes:
  pipeline-data:
    driver: local
```

This mounts to `/app/data` inside the container. If using the **Dockerfile** build pack (not Compose), add a persistent volume in Coolify:

| Mount Path | Description |
|------------|-------------|
| `/app/data` | SQLite database storage |

---

## Step 8: Deploy

1. Click **"Deploy"** in your Coolify application
2. Coolify will:
   - Clone your repository
   - Build the Docker image (multi-stage: deps > build > production)
   - Start the container
3. The entrypoint script will automatically:
   - Run Prisma migrations (`prisma db push`)
   - Seed the database if `AUTO_SEED=true` and the database is empty
   - Start the Next.js server on port 3001

### Monitor the build logs in Coolify to verify:

```
==> Pipeline Monitor starting...
    Repo: your-username/your-repo
==> Running database migrations...
==> Database has 0 pipeline runs.
==> Starting server on port 3001...
```

---

## Step 9: Set Up the GitHub Webhook

After deployment, configure GitHub to send workflow events to your app:

1. Go to your target repository on GitHub: **Settings > Webhooks > Add webhook**
2. Fill in:

| Field | Value |
|-------|-------|
| **Payload URL** | `https://pipeline.yourdomain.com/api/webhooks/github` |
| **Content type** | `application/json` |
| **Secret** | The same value you set for `GITHUB_WEBHOOK_SECRET` |

3. Under **"Which events would you like to trigger this webhook?"**, select **"Let me select individual events"** and check:
   - **Workflow runs**
   - **Workflow jobs**
4. Click **"Add webhook"**

---

## Step 10: Verify Everything Works

1. Visit `https://pipeline.yourdomain.com` -- you should see the dashboard
2. Check the health endpoint: `https://pipeline.yourdomain.com/api/health`
3. Trigger a workflow run on your GitHub repo (push a commit or manually trigger)
4. The dashboard should update in real-time via SSE

---

## Monitoring Multiple Repositories

To monitor a different repository, create a **new Coolify application** with:
- The same source code/repository
- Different `GITHUB_OWNER` and `GITHUB_REPO` values
- A different domain (e.g., `pipeline-repo2.yourdomain.com`)
- A separate webhook on that GitHub repository

Each app instance runs independently with its own SQLite database.

---

## Troubleshooting

### Container keeps restarting
- Check Coolify logs for errors
- Verify all **required** environment variables are set
- Make sure `GITHUB_TOKEN` has the correct scopes (`repo`, `actions`)

### Webhook not working
- Verify the **Payload URL** matches your domain exactly
- Check that `GITHUB_WEBHOOK_SECRET` matches between GitHub and Coolify env vars
- Look at GitHub's webhook delivery log (Settings > Webhooks > Recent Deliveries)

### Database errors
- Make sure the `/app/data` volume is mounted and writable
- Check that `DATABASE_URL` is not overridden to an invalid path

### Health check failing
- The health endpoint is at `/api/health`
- The app needs ~10-15 seconds to start (covered by `start_period: 15s` in the compose file)

### Build fails
- Make sure `package-lock.json` is committed (required by `npm ci`)
- Check that the Dockerfile path is correct in Coolify settings

---

## Environment Variables Quick Reference

```bash
# === REQUIRED ===
GITHUB_TOKEN=ghp_your_personal_access_token
GITHUB_WEBHOOK_SECRET=your_webhook_secret_here
GITHUB_OWNER=your-github-username
GITHUB_REPO=your-repo-name
NEXTAUTH_SECRET=your_random_secret
NEXT_PUBLIC_APP_URL=https://pipeline.yourdomain.com

# === OPTIONAL ===
API_TOKEN=
AUTO_SEED=false
DATABASE_URL=file:/app/data/pipeline.db
PORT=3001
```
