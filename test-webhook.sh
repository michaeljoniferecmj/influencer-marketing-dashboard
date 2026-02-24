#!/bin/bash

# Test script to manually send data to your pipeline monitor
# Usage: ./test-webhook.sh <webhook-url>

WEBHOOK_URL="${1:-https://pipeline.shuakipie.dev/api/webhook}"

echo "Testing webhook connection to: $WEBHOOK_URL"
echo ""

# Test payload
PAYLOAD='{
  "event": "test",
  "workflow": "Manual Test",
  "status": "success",
  "run_id": 999999,
  "run_number": 1,
  "head_branch": "main",
  "head_sha": "test123",
  "actor": "shuakipie87",
  "repository": "shuakipie87/influencer-marketing-dashboard-working",
  "html_url": "https://github.com/shuakipie87/influencer-marketing-dashboard-working/actions",
  "created_at": "'$(date -u +%Y-%m-%dT%H:%M:%SZ)'",
  "updated_at": "'$(date -u +%Y-%m-%dT%H:%M:%SZ)'"
}'

echo "Sending payload:"
echo "$PAYLOAD" | jq '.' 2>/dev/null || echo "$PAYLOAD"
echo ""

# Send request
RESPONSE=$(curl -s -w "\n%{http_code}" -X POST "$WEBHOOK_URL" \
  -H "Content-Type: application/json" \
  -d "$PAYLOAD")

HTTP_CODE=$(echo "$RESPONSE" | tail -n1)
BODY=$(echo "$RESPONSE" | head -n-1)

echo "Response:"
echo "HTTP Status: $HTTP_CODE"
echo "Body: $BODY"
echo ""

if [ "$HTTP_CODE" -eq 200 ] || [ "$HTTP_CODE" -eq 201 ]; then
  echo "✅ SUCCESS: Webhook delivered successfully!"
else
  echo "❌ FAILED: Webhook delivery failed (HTTP $HTTP_CODE)"
fi
