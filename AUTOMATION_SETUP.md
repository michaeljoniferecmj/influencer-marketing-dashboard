# Automation Setup Guide

This guide explains how to configure and use the automated scheduling features for monthly reports and data refresh.

## Features

### 1. Monthly Reports

- Automatically generate PDF reports on a scheduled basis
- Email reports to specified recipients
- Customizable schedule using cron expressions

### 2. Data Refresh

- **Weekly Refresh**: Automatically update data from Google Sheets
- **Daily Refresh**: Update data every day
- Email notifications when significant changes are detected

### 3. Monthly Snapshots

- Automatically save monthly data snapshots
- Captures data on the last day of each month
- Enables historical reporting and trend analysis

## Email Configuration

To enable email functionality, you need to configure SMTP settings in your `.env` file:

```bash
# Email Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password

# Optional: Base URL for links in emails
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

### Gmail Setup

If using Gmail, you'll need to create an App Password:

1. Go to Google Account settings
2. Security → 2-Step Verification
3. App passwords → Generate new app password
4. Use the generated password in `SMTP_PASS`

### Other Email Providers

For other providers, use their SMTP settings:

**Outlook/Office 365:**

```
SMTP_HOST=smtp-mail.outlook.com
SMTP_PORT=587
```

**SendGrid:**

```
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USER=apikey
SMTP_PASS=your-sendgrid-api-key
```

## Configuring Automation

### Via UI

1. Navigate to the automation page:
   - From dashboard, click the **Automation** button in the header
   - Or go directly to `/{clientSlug}/automation`

2. Configure each automation type:
   - **Monthly Report**
     - Toggle enabled/disabled
     - Set cron schedule
     - Add email recipients

   - **Data Refresh**
     - Choose weekly or daily (or both)
     - Set cron schedules

   - **Monthly Snapshot**
     - Toggle enabled/disabled
     - Schedule runs on last day of month

3. Click **Save Settings**

### Via Configuration Files

Automation configs are stored in `automation-config/{clientSlug}.json`:

```json
{
  "clientSlug": "keystone-cosmetics",
  "schedules": {
    "monthlyReport": {
      "enabled": true,
      "cronTime": "0 9 1 * *",
      "recipients": ["team@example.com", "client@example.com"]
    },
    "weeklyDataRefresh": {
      "enabled": true,
      "cronTime": "0 8 * * 1"
    },
    "dailyDataRefresh": {
      "enabled": false,
      "cronTime": "0 6 * * *"
    },
    "monthlySnapshot": {
      "enabled": true,
      "cronTime": "0 23 28-31 * *"
    }
  }
}
```

## Cron Expression Reference

Cron format: `minute hour day-of-month month day-of-week`

Common examples:

| Expression       | Description                       |
| ---------------- | --------------------------------- |
| `0 9 1 * *`      | 9:00 AM on the 1st of every month |
| `0 8 * * 1`      | 8:00 AM every Monday              |
| `0 6 * * *`      | 6:00 AM every day                 |
| `0 23 28-31 * *` | 11:00 PM on last 4 days of month  |
| `*/30 * * * *`   | Every 30 minutes                  |
| `0 0,12 * * *`   | 12:00 AM and 12:00 PM every day   |

Resources:

- [Crontab Guru](https://crontab.guru/) - Interactive cron expression tester
- [Cron Expression Generator](https://crontab-generator.org/)

## Starting the Scheduler

### Development

In development mode, the scheduler needs to be manually initialized. Add to your `server.js` or startup script:

```javascript
import { schedulerService } from "./services/scheduler";

// Initialize scheduler on server start
schedulerService.initialize();
```

### Production (Vercel)

⚠️ **Note**: Vercel's serverless functions don't support long-running cron jobs. For production, you have two options:

#### Option 1: Vercel Cron Jobs

Add to `vercel.json`:

```json
{
  "crons": [
    {
      "path": "/api/cron/monthly-report",
      "schedule": "0 9 1 * *"
    },
    {
      "path": "/api/cron/data-refresh",
      "schedule": "0 8 * * 1"
    },
    {
      "path": "/api/cron/monthly-snapshot",
      "schedule": "0 23 28-31 * *"
    }
  ]
}
```

Then create corresponding API endpoints in `app/api/cron/`.

#### Option 2: External Cron Service

Use a service like [cron-job.org](https://cron-job.org/) or [EasyCron](https://www.easycron.com/) to hit your API endpoints:

- `POST https://yourdomain.com/api/{clientSlug}/generate-report`
- `POST https://yourdomain.com/api/{clientSlug}/refresh`
- `POST https://yourdomain.com/api/{clientSlug}/snapshot/create`

## API Endpoints

### Generate Report

```
POST /api/{clientSlug}/generate-report
```

Generates a PDF report and returns it as binary data.

### Refresh Data

```
POST /api/{clientSlug}/refresh
```

Fetches latest data from Google Sheets.

Response:

```json
{
  "success": true,
  "message": "Data refreshed successfully",
  "timestamp": "2025-01-13T10:00:00.000Z",
  "metrics": {...},
  "influencersCount": 50
}
```

### Create Snapshot

```
POST /api/{clientSlug}/snapshot/create
```

Creates a snapshot of current data.

### Get Automation Config

```
GET /api/{clientSlug}/automation
```

Returns current automation configuration.

### Update Automation Config

```
PUT /api/{clientSlug}/automation
```

Updates automation configuration.

Body:

```json
{
  "schedules": {
    "monthlyReport": {
      "enabled": true,
      "cronTime": "0 9 1 * *",
      "recipients": ["email@example.com"]
    },
    ...
  }
}
```

## Monitoring

### Check Active Tasks

In your server console, you'll see logs like:

```
✓ Scheduled monthly report for keystone-cosmetics: 0 9 1 * *
✓ Scheduled weekly data refresh for keystone-cosmetics: 0 8 * * 1
✓ Scheduled monthly snapshot for keystone-cosmetics: 0 23 28-31 * *
```

### Email Notifications

When data refresh detects significant changes (>20% change in key metrics), an email notification is sent with:

- Number of new influencers added
- Number of metrics updated
- List of significant changes

## Troubleshooting

### Emails Not Sending

1. **Check SMTP credentials**

   ```bash
   # Test email connection
   curl -X POST http://localhost:3000/api/test-email
   ```

2. **Check console for errors**
   - Look for "Email server connection failed" messages
   - Verify SMTP settings in `.env`

3. **Gmail specific issues**
   - Enable "Less secure app access" or use App Password
   - Check 2-Factor Authentication is enabled

### Schedules Not Running

1. **Verify scheduler is initialized**
   - Check console for "Scheduler service initialized successfully"

2. **Check cron expression syntax**
   - Use [Crontab Guru](https://crontab.guru/) to validate

3. **Check config file exists**
   - Look in `automation-config/{clientSlug}.json`
   - Ensure `enabled: true` for desired schedules

### Report Generation Fails

1. **Check Puppeteer installation**

   ```bash
   npm install puppeteer
   ```

2. **Memory issues**
   - PDF generation requires significant memory
   - Increase Node memory limit: `NODE_OPTIONS=--max-old-space-size=4096`

## Best Practices

1. **Test schedules first**
   - Start with daily/weekly before enabling monthly
   - Verify emails are received correctly

2. **Use appropriate frequencies**
   - Monthly reports: 1st of month
   - Data refresh: Once daily or weekly
   - Snapshots: Last day of month

3. **Monitor resource usage**
   - PDF generation is resource-intensive
   - Avoid overlapping schedules

4. **Keep recipient lists updated**
   - Remove inactive email addresses
   - Use distribution lists for teams

5. **Backup automation configs**
   - Store `automation-config/` in version control
   - Document custom schedules

## Support

For issues or questions:

1. Check console logs for error messages
2. Verify all environment variables are set
3. Test API endpoints manually using curl/Postman
4. Review automation config JSON files

## Security Notes

- Store SMTP credentials in environment variables, never in code
- Use app-specific passwords instead of main account passwords
- Regularly rotate SMTP credentials
- Limit email recipient lists to authorized personnel
- Consider using a dedicated email service for production (SendGrid, Mailgun, etc.)
