# Adding Ayu Cosmetics Client

This guide explains how to fully implement the new client **Ayu Cosmetics** into the dashboard.

## 1. Configuration Setup

The configuration for Ayu Cosmetics has been added to `config/clients.ts`.

**Details:**

- **Name:** Ayu Cosmetics
- **Slug:** `ayu-cosmetics`
- **Sheet ID:** `1v6DeuuRfl_DNB6z1ll4l4avs_OChDBr06FsdJZ5X5dg`
- **Sheet URL:** [View Sheet](https://docs.google.com/spreadsheets/d/1v6DeuuRfl_DNB6z1ll4l4avs_OChDBr06FsdJZ5X5dg/edit?gid=351172922#gid=351172922)
- **Password:** `AyuCosmetics2025!` (Default, change if needed)

## 2. Step-by-Step Implementation

### Step 1: Grant Access to Google Service Account

**Crucial Step:** The dashboard cannot read the Google Sheet unless you share the sheet with the Service Account email.

1.  Open your `google-credentials.json` file in the project root.
2.  Find the `client_email` field (e.g., `influencer-dashboard@...iam.gserviceaccount.com`).
3.  Copy this email address.
4.  Go to the [Ayu Cosmetics Google Sheet](https://docs.google.com/spreadsheets/d/1Ya5c3NJbe560xtD43XFeKceisYBKFXyHYvbcotNAWLo/edit).
5.  Click the **Share** button (top right).
6.  Paste the email address and give it **Viewer** permission.
7.  Click **Send/Share**.

### Step 2: Add the Logo

1.  Obtain the Ayu Cosmetics logo (PNG or SVG recommended).
2.  Name the file `ayu-logo.png`.
3.  Place it in the `public/` folder of the project:
    `c:\D-drive-94828\MY PROJECTS\Jobs\influencer-marketing-dashboard\public\ayu-logo.png`

### Step 3: Verify Sheet Names & Cells

The dashboard expects specific tab names and cell locations.

1.  **Check Tab Names**: Ensure the Google Sheet has tabs named exactly:
    - `Dashboard Stats`
    - `Live Contact & Engagement Tracker` (or `Live Engagement Tracker`)
2.  **Verify Cell Mappings**:
    - Open `config/clients.ts`.
    - Check the `metricCells` for `ayu-cosmetics`.
    - Example: Does `totalContacts` actually live in cell `B7` of the `Dashboard Stats` tab?
    - If the structure differs from other clients, update the cell references in `config/clients.ts` to match the new sheet.

### Step 4: Test the Dashboard

1.  Run the development server if not already running:
    ```bash
    npm run dev
    ```
2.  Open your browser to:
    [http://localhost:3063/ayu-cosmetics](http://localhost:3063/ayu-cosmetics)
3.  Enter the password: `AyuCosmetics2025!`
4.  Verify that data loads correctly.

## 3. Troubleshooting

- **No Data / Spinner Forever:** Likely a permission issue. Double-check Step 1.
- **Wrong Numbers:** The cell references in `config/clients.ts` don't match the Google Sheet. You'll need to manually compare them.
