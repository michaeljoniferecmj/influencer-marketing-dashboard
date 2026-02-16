# Influencer Dashboard - Spreadsheet Data Requirements

## Overview

This document explains how the Influencer Marketing Dashboard reads and filters data from Google Sheets. Understanding these rules will help you update the spreadsheets correctly to control which influencers appear on the dashboard.

---

## 📊 Spreadsheet Structure Requirements

### Required Sheet Name

The dashboard looks for a specific sheet tab name defined in the client configuration:

- **Ayu Cosmetics**: `Live Content & Engagement Tracker`
- **Hair Tools**: `Live Content & Engagement Tracker`

> ⚠️ **Important**: If the sheet name doesn't match exactly (including spaces and ampersand), the data won't load correctly.

---

## 📋 Column Structure

The dashboard expects the following column layout in the influencer sheet:

| Column   | Letter | Expected Data                      | Required?           |
| -------- | ------ | ---------------------------------- | ------------------- |
| Column A | A      | Instagram Profile URL              | ✅ **REQUIRED**     |
| Column B | B      | Follower Count                     | Optional            |
| Column C | C      | Number of Stories                  | Optional            |
| Column D | D      | Story Views                        | Optional            |
| Column E | E      | Post Link (Live Content URL)       | Optional            |
| Column F | F      | Post Likes                         | Optional            |
| Column G | G      | Post Comments                      | Optional            |
| Column H | H      | Total Engagements (Default)        | For sorting/display |
| Column I | I      | Total Engagements (Alt)            | Configurable        |
| Column J | J      | Total Views / Post Views (Default) | For display         |
| Column K | K      | Post Views (Alt)                   | Configurable        |
| Column N | N      | Total Story Views                  | For display         |

---

## ✅ Influencer Inclusion Criteria

An influencer will **APPEAR** on the dashboard if ALL of these conditions are met:

### 1. Column A Contains Instagram URL

```
✅ https://www.instagram.com/username/
✅ https://instagram.com/username
❌ @username (no Instagram URL)
❌ Empty cell
❌ TikTok or other platform URLs
```

### 2. Column A Does NOT Have Red Background

- Rows with **red background color** in Column A are **excluded**
- This is the recommended way to "hide" an influencer without deleting their data
- The red must be clearly red (RGB where red > 0.7, green < 0.5, blue < 0.5)

### 3. Has Live Content (Posts OR Stories)

The influencer must have at least ONE of the following:

- **Live Post**: Column E contains a valid Instagram or TikTok URL
- **Live Stories**: Stories count (Column C) > 0

**If the influencer has NO live post URL AND 0 stories, they will be EXCLUDED.**

> ℹ️ **Note**: Having Post Views or Engagements alone is NOT enough. The influencer must have actual live content to be displayed.

---

## ❌ Influencer Exclusion Criteria

An influencer will **NOT APPEAR** if ANY of these are true:

| Condition                                                | Result      |
| -------------------------------------------------------- | ----------- |
| Column A is empty                                        | ❌ Excluded |
| Column A doesn't contain "instagram.com"                 | ❌ Excluded |
| Column A has red background                              | ❌ Excluded |
| No live post (Column E empty or invalid) AND Stories = 0 | ❌ Excluded |

---

## 🔧 Common Issues & Solutions

### Issue 1: "Too Many Influencers Showing"

**Cause**: Rows have a live post in Column E or stories > 0 even though you don't want them displayed.

**Solutions**:

1. **Recommended**: Apply a **red background color** to Column A for rows you want to hide
2. **Alternative**: Clear the post link in Column E AND set stories to 0 in Column C
3. **Alternative**: Remove the Instagram URL from Column A

### Issue 2: "Influencer Not Showing"

**Cause**: Missing or invalid data.

**Checklist**:

- [ ] Does Column A have a valid Instagram URL? (must include "instagram.com")
- [ ] Does Column E have a valid post/reel URL? OR is Stories (Column C) > 0?
- [ ] Is Column A background NOT red?
- [ ] Is the data on the correct sheet tab?

### Issue 3: "Username Shows 'https:' at the End"

**Cause**: Column A contains the Instagram URL concatenated with another URL (like the post link).

**Solution**:

- Column A should ONLY contain the Instagram profile URL
- The post/content link should be in Column E (or another separate column)

**❌ Wrong (Column A)**:

```
https://www.instagram.com/username/ https://www.instagram.com/reel/ABC123
```

**✅ Correct (Column A)**:

```
https://www.instagram.com/username/
```

And put the reel link in Column E.

---

## 📝 How to Hide Influencers (Recommended Method)

The easiest way to hide an influencer from the dashboard without deleting their data:

1. Select the **cell in Column A** for that row
2. Apply a **red background color** (any shade of red works)
3. The dashboard will automatically skip that row

This method:

- ✅ Preserves all data for historical reference
- ✅ Easy to undo (just remove the red background)
- ✅ Clear visual indicator of inactive influencers

---

## 📊 Column Configuration by Client

### Ayu Cosmetics

```javascript
influencerSheet: "Live Content & Engagement Tracker";
// Uses default column indices
```

### Hair Tools

```javascript
influencerSheet: "Live Content & Engagement Tracker";
// Uses default column indices
```

### Default Column Indices (0-based):

- Stories: Column C (index 2)
- Total Story Views: Column N (index 13)
- Post Views: Column J (index 9)
- Total Engagements: Column H (index 7)

---

## 🔄 Data Refresh

- Dashboard data is **cached for 5 minutes**
- To see immediate changes, wait 5 minutes or restart the server
- Hard refresh the browser (`Ctrl+Shift+R`) to clear browser cache

---

## 📧 Need Help?

If you're still having issues after following this guide:

1. Check that the sheet name matches exactly
2. Verify Column A has valid Instagram URLs
3. Check for red backgrounds on rows you want to include
4. Verify at least one activity column has data

---

_Last updated: December 9, 2025_
