# Influencer Marketing Dashboard - Step-by-Step Guide

This guide explains how the project works, how to set it up, and how to use its features.

## 1. Project Overview

This is a **Next.js 15** application designed to track and visualize influencer marketing campaigns. It serves as a dashboard that pulls real-time data from **Google Sheets**, ensuring that your marketing team (and clients) can view up-to-date metrics without directly editing the raw data sheets.

**Key Features:**

- **Dynamic Dashboard**: Visualizes data for multiple clients using a single codebase.
- **Google Sheets Integration**: Reads data directly from specified Google Sheets.
- **Automation System**: Schedules monthly PDF reports, data refreshes, and email notifications.
- **Scraping Tools**: Scripts to update influencer profile pictures and post thumbnails automatically.

**Technology Stack:**

- **Frontend**: Next.js 15 (App Router), React, Tailwind CSS.
- **Backend/Services**: Node.js, `googleapis` (Sheets/Drive), `nodemailer` (Email), `node-cron` (Scheduling).
- **PDF Generation**: Puppeteer, jsPDF.

---

## 2. Prerequisites

Before running the project, ensure you have the following:

1.  **Node.js**: Installed on your machine (v18 or higher recommended).
2.  **Google Cloud Service Account**:
    - You need a `google-credentials.json` file.
    - This file authenticates the app with Google APIs to read your Sheets and Drive folders.
    - **Important**: The Google Sheet used must be shared with the `client_email` found inside this JSON file.
3.  **SMTP Email Server** (Optional for Automation):
    - Required if you want the app to send automated email reports.
    - Services like Gmail (App Password), SendGrid, or AWS SES work well.

---

## 3. Installation Step-by-Step

### Step 1: Clone or Open the Project

Navigate to the project folder in your terminal:

```bash
cd c:\D-drive-94828\MY PROJECTS\Jobs\influencer-marketing-dashboard
```

### Step 2: Install Dependencies

Run the following command to install all necessary libraries:

```bash
npm install
```

### Step 3: Configure Environment Variables

Create a file named `.env` in the root directory. You can copy the structure from `.env.example` if it exists. Add your email configuration:

```env
# Email Configuration (for reports & notifications)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-specific-password

# Base URL for the application
NEXT_PUBLIC_BASE_URL=http://localhost:3063
```

### Step 4: Add Google Credentials

Place your `google-credentials.json` file in the root directory of the project. This file is critical for fetching data.

---

## 4. How the Project Works

### Client Configuration (`config/clients.ts`)

The app is designed to support multiple clients. Each client is defined in `config/clients.ts`. This file maps a "slug" (URL path) to specific Google Sheet configurations.

**Example Entry:**

```typescript
'keystone-cosmetics': {
  name: 'Keystone Cosmetics',
  slug: 'keystone-cosmetics',
  googleSheetId: '1ER9b0wcl...', // ID of the Google Sheet
  metricColumns: { ... },      // Maps metrics to specific columns
  metricCells: { ... }         // Maps single values to specific cells
}
```

_To add a new client, you simply add a new object to this file._

### Dashboard Routing

The application uses dynamic routing. The main interface is located at:
`http://localhost:3063/[clientSlug]`

### Automation System

The project has a built-in scheduler (using `node-cron`) that can:

1.  **Refresh Data**: Re-fetch data from Google Sheets daily or weekly.
2.  **Generate Reports**: Create PDF summaries and email them.
3.  **Snapshots**: Save historical data at the end of the month.

Configuration for these schedules sits in `automation-config/[clientSlug].json` or can be managed via the UI at `/[clientSlug]/automation`.

---

## 5. Running the Application

### Development Server

To start the application locally:

```bash
npm run dev
```

Note: The project is configured to run on port **3063**.

### Accessing the Dashboard

Once the server is running, open your browser and go to your client's URL. Based on the config file, current clients are:

- **Keystone Cosmetics**: [http://localhost:3063/keystone-cosmetics](http://localhost:3063/keystone-cosmetics)
- **Sons UK**: [http://localhost:3063/sons-uk](http://localhost:3063/sons-uk)
- **Gtechniq**: [http://localhost:3063/gtechniq](http://localhost:3063/gtechniq)

_(You may be prompted for a password, which is also defined in `config/clients.ts`)_

---

## 6. Using Scripts (Scraping)

The `scripts/` folder contains tools to scrape data that isn't in the spreadsheet, like profile pictures. Run these manually when needed:

- **Scrape Profile Pictures**:
  ```bash
  npm run scrape:profiles
  ```
- **Scrape Post Thumbnails**:
  ```bash
  npm run scrape:thumbnails
  ```
- **Scrape Post Details**:
  ```bash
  npm run scrape:posts
  ```

---

## 7. Troubleshooting

**Q: I see a "500 Internal Server Error" or no data loading.**
A: Check your `google-credentials.json`. Ensure the Service Account email has "Viewer" access to the Google Sheet ID defined in `config/clients.ts`.

**Q: Automation emails are not sending.**
A: Verify your `.env` SMTP settings. If using Gmail, ensure you are using an **App Password**, not your main password.

**Q: How do I change which cell a metric reads from?**
A: Open `config/clients.ts`, find the client, and update the `metricCells` object to point to the correct cell (e.g., `'Dashboard Stats'!B7`).
