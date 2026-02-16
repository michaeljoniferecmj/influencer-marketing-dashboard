# Google Sheets API Optimization Summary

## Problem

The dashboard was hitting **Google Sheets API quota limits** with the error:

```
Error: Quota exceeded for quota metric 'Read requests' and limit 'Read requests per minute per user'
```

**Root Cause**: Making 18+ individual API calls per dashboard load to fetch metrics from different cells.

**Google's Limit**: 60 read requests per minute per user

---

## Solutions Implemented

### 1. Batch API Fetching

**File**: `services/google-sheets.ts`

- **Before**: 18+ individual `values.get()` calls using `Promise.all()`
- **After**: Single `values.batchGet()` call that fetches all cells at once
- **Impact**: Reduced from **18+ API calls** to **1 API call** for metrics

**New Method Added**:

```typescript
batchFetchCellValues(sheetId: string, cellRefs: (string | undefined)[]): Promise<number[]>
```

This uses Google Sheets API's `spreadsheets.values.batchGet()` endpoint to fetch multiple cell ranges in a single request.

---

### 2. Caching Layer

**File**: `lib/cache.ts` (new file)

Implemented an in-memory cache with TTL (Time To Live):

- **Cache Duration**: 5 minutes (300 seconds)
- **Auto-cleanup**: Runs every 5 minutes to remove expired entries
- **Thread-safe**: Singleton pattern

**Cached Routes**:

1. `/api/[clientSlug]/data` - Dashboard metrics and influencers
2. `/api/[clientSlug]/report-content` - Report content (stories/posts)
3. `/api/[clientSlug]/generate-report` - PDF generation data

**Benefits**:

- First load: Hits Google Sheets API
- Subsequent loads within 5min: Instant response from cache
- No API calls wasted on repeated requests

---

### 3. Cache Management API

**File**: `app/api/cache/clear/route.ts` (new file)

Created endpoint to manually clear cache when needed:

```bash
# Clear cache for specific client
DELETE http://localhost:3063/api/cache/clear?client=keystone-cosmetics

# Clear all cache
DELETE http://localhost:3063/api/cache/clear
```

---

## API Call Reduction

### Before Optimization:

- **Per Dashboard Load**: 18+ API calls for metrics + 2 for influencers = **20+ calls**
- **With 3 page refreshes**: 60+ calls = **QUOTA EXCEEDED**

### After Optimization:

- **First Load**: 1 batch call for metrics + 2 for influencers = **3 calls**
- **Subsequent loads (within 5min)**: **0 calls** (served from cache)
- **With 20 page refreshes in 5min**: 3 calls total = **95% reduction**

---

## Files Modified

### New Files:

1. `lib/cache.ts` - Caching utility
2. `app/api/cache/clear/route.ts` - Cache management endpoint

### Modified Files:

1. `services/google-sheets.ts`
   - Added `batchFetchCellValues()` method
   - Updated `getMetrics()` to use batch fetching

2. `app/api/[clientSlug]/data/route.ts`
   - Added caching logic
   - 5-minute TTL

3. `app/api/[clientSlug]/report-content/route.ts`
   - Migrated to centralized cache
   - 5-minute TTL

4. `app/api/[clientSlug]/generate-report/route.ts`
   - Added caching for report data
   - 5-minute TTL

---

## Testing

### Wait for Quota Reset:

Google's rate limit resets after 60 seconds. Wait 1 minute, then:

1. **Refresh the dashboard**: http://localhost:3063/keystone-cosmetics
2. **Check console logs**:
   - First load: `⏳ Cache miss for keystone-cosmetics - fetching from Google Sheets`
   - Second load: `✅ Cache hit for keystone-cosmetics`

### Clear Cache When Needed:

```bash
curl -X DELETE http://localhost:3063/api/cache/clear?client=keystone-cosmetics
```

---

## Benefits

1. ✅ **No more quota errors** - Drastically reduced API calls
2. ✅ **Faster response times** - Cache serves data instantly
3. ✅ **Better user experience** - No "Failed to fetch" errors
4. ✅ **Cost savings** - Fewer API calls = lower usage costs
5. ✅ **Scalability** - Can handle more concurrent users

---

## Next Steps (Optional Future Improvements)

1. **Redis Cache**: Replace in-memory cache with Redis for:
   - Persistence across server restarts
   - Multi-server deployments
   - Distributed caching

2. **Configurable TTL**: Make cache duration configurable per client

3. **Cache Warming**: Pre-fetch data before cache expires

4. **Webhook Integration**: Google Sheets webhook to invalidate cache on updates

5. **Database Snapshots**: Store historical data in database instead of relying solely on Google Sheets

---

## Monitoring

Watch for these log messages:

- `✅ Cache hit for {client}` - Data served from cache
- `⏳ Cache miss for {client}` - Fetching fresh data from Google Sheets
- `✅ Using cached data for report generation` - Report using cached data

---

**Date**: 2025-12-08
**Status**: ✅ Implemented and Ready for Testing
