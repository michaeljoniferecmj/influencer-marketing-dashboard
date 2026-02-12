# Client Setup & Mapping Guide

This guide explains how to correctly map client configuration in `config/clients.ts` to their respective Google Sheets to ensure data accuracy in the dashboard.

## Overview
Each client in `clients.ts` requires specific mappings that tell the application where to find data in their Google Sheet. If these mappings are incorrect, the dashboard will show 0s, wrong numbers, or fail to load.

## Step-by-Step Mapping Process

### 1. Identify the Google Sheet
Find the `googleSheetId` from the client's spreadsheet URL.
*   Example URL: `https://docs.google.com/spreadsheets/d/1-0mE3Qb461avOelnFdGG_i9XF9s11OlIT079KbPUbeI/edit`
*   ID: `1-0mE3Qb461avOelnFdGG_i9XF9s11OlIT079KbPUbeI`

### 2. Configure Sheet Names
You need to specify the exact name of the tabs (sheets) within the spreadsheet.
*   **`influencerSheet`**: The tab containing the list of influencers and their individual post data.
    *   *Common names*: 'Live Content & Engagement Tracker', 'Live Engagement Tracker', 'Influencer Tracker'.
*   **Metric Cells Sheet**: The tab containing summary stats for the top of the dashboard.
    *   *Common names*: 'Dashboard Stats', 'DASHBOARD', 'Overview'.
    *   *Note*: This name is used inside the `metricCells` values (e.g., `'Dashboard Stats'!B3`).

### 3. Map Dashboard Metrics (`metricCells`)
These mappings populate the summary cards at the top of the client dashboard.
*   Open the Dashboard/Stats sheet in the Google Doc.
*   Identify the cell address (e.g., B3, C5) for each metric.
*   **Key Metrics to Map:**
    *   `impressions`: Total Audience Reach / Impressions
    *   `totalViews`: Total Est. Views
    *   `storyViews`: Total Story Views
    *   `postViews`: Total Post Views
    *   `totalEngagement`: Total Engagements
    *   `engagementRate`: Overall Engagement Rate
    *   `costPerView`: Cost Per View (CPV)
    *   `costPerEngagement`: Cost Per Engagement (CPE)
    *   `earnedMediaValue`: Total EMV
    *   `dataReviewed`: Total Reach / Data Reviewed
    *   `totalContacts`: Total Influencers Contacted
    *   `totalAgreed`: Total Influencers Agreed

**Example (Australian Butchers Store):**
In this specific sheet, the tab is named **'DASHBOARD'**.
```typescript
metricCells: {
  impressions: "'DASHBOARD'!B3",
  totalViews: "'DASHBOARD'!B4", // Verify if Vertical or Horizontal layout
  // ...
}
```

### 4. Map Influencer Data (`influencerColumns`)
These mappings tell the app which column number corresponds to which data point in the **Influencer Sheet**.
*   **Important**: The application uses **0-based indexing**.
    *   Column A = 0
    *   Column B = 1
    *   Column C = 2
    *   ...etc.
*   Open the 'Live Content & Engagement Tracker' sheet.
*   Count the columns to find the index for each header.

**Verification for Australian Butchers Store:**
*   **Account** (Column C) -> Index `2`
*   **Followers** (Column D) -> Index `3`
*   **Stories** (Column E) -> Index `4`
*   **Est. Story Views** (Column F) -> Index `5`
*   **Post Live** (Column H) -> Index `7`
*   **Likes** (Column I) -> Index `8`
*   **Comments** (Column J) -> Index `9`
*   **Engagements** (Column M) -> Index `12`
*   **Est. Post Views** (Column N) -> Index `13`
*   **Total Stories Reach** (Column Q) -> Index `16`
*   **EMV** (Column U) -> Index `20` (if needed)

### 5. Map Metric Columns (`metricColumns`)
These are single-letter column identifiers (e.g., 'A', 'B', 'M') used for fallback calculations or detailed breakdowns.
*   Open the 'Live Content & Engagement Tracker' sheet.
*   Match the metric to the column letter.

**Correction for Australian Butchers Store:**
*   `impressions`: 'Q' (Total Stories Reach)
*   `totalViews`: 'N' (Est. Post Views - often used as primary view stat if not summed)
*   `storyViews`: 'Q'
*   `postViews`: 'N'
*   `totalEngagement`: 'M' (Was incorrectly mapped to 'L')
*   `engagementRate`: 'P' (Was incorrectly mapped to 'O')
*   `earnedMediaValue`: 'U'

## Checklist for New Clients
- [ ] Correct Google Sheet ID
- [ ] Correct Sheet Tab Names (Check for casing! 'Dashboard' vs 'DASHBOARD')
- [ ] `metricCells` point to the correct cells on the summary sheet.
- [ ] `influencerColumns` indices match the columns in the tracker sheet (A=0, B=1...).
- [ ] `metricColumns` letters match the columns in the tracker sheet.
