# Monthly Snapshots System

## Overview

The dashboard now includes an automatic monthly snapshot system that captures and stores campaign data at the end of each month, allowing you to view historical performance data.

## How It Works

### 1. **Automatic Snapshots**

- Runs automatically on the **last day of each month at 11:59 PM**
- Captures all metrics and influencer data
- Stores snapshots in `snapshots/[client-slug]/YYYY-MM.json`
- Configured via Vercel Cron Jobs (see `vercel.json`)

### 2. **Month Selector in Dashboard**

- Located in the top-right of the header
- Shows "Current (Live Data)" and all archived months
- Select any month to instantly load that historical snapshot
- Data updates automatically when you change the selection

### 3. **Manual Snapshot Creation**

You can manually create a snapshot anytime by calling:

```bash
curl -X POST http://localhost:3063/api/[client-slug]/snapshot/save
```

Or in production:

```bash
curl -X POST https://your-domain.com/api/[client-slug]/snapshot/save
```

## API Endpoints

### Save Snapshot (Manual)

```
POST /api/[client-slug]/snapshot/save
```

Creates a snapshot of current data for the current month.

### List Available Snapshots

```
GET /api/[client-slug]/snapshot/list
```

Returns all available snapshots for a client.

### Load Specific Snapshot

```
GET /api/[client-slug]/snapshot/[YYYY-MM]
```

Loads data from a specific month's snapshot.

### Automated Cron Job

```
GET /api/cron/monthly-snapshot
```

Automatically runs end-of-month for all clients. This endpoint is triggered by Vercel Cron.

## Snapshot File Structure

```json
{
  "clientSlug": "keystone-cosmetics",
  "snapshotDate": "2025-11",
  "createdAt": "2025-11-12T10:23:00.000Z",
  "metrics": {
    "impressions": 9583895,
    "totalViews": 886470,
    ...
  },
  "influencers": [
    {
      "username": "example",
      "followers": 1000,
      ...
    }
  ]
}
```

## Deployment Notes

### Vercel (Recommended)

- Cron jobs are automatically configured via `vercel.json`
- No additional setup needed when deployed to Vercel
- The cron runs in your deployment's timezone

### Other Platforms

If not using Vercel, you can trigger the cron endpoint using:

- **External Cron Service**: [cron-job.org](https://cron-job.org), EasyCron, etc.
- **GitHub Actions**: Create a scheduled workflow
- **Server Cron**: Set up a cron job on your server

Example cron schedule (runs on last day of month at 11:59 PM):

```
59 23 28-31 * * curl https://your-domain.com/api/cron/monthly-snapshot
```

## Security

For production, add authentication to the cron endpoint by:

1. Adding `CRON_SECRET` to your environment variables
2. Uncomment the auth check in `/app/api/cron/monthly-snapshot/route.ts`
3. Pass the secret in the Authorization header:

```bash
curl -H "Authorization: Bearer YOUR_SECRET" https://your-domain.com/api/cron/monthly-snapshot
```

## Testing

To test the system locally:

```bash
# Create a snapshot
npm run dev
curl -X POST http://localhost:3063/api/keystone-cosmetics/snapshot/save

# Refresh the dashboard to see the new snapshot in the dropdown
```
