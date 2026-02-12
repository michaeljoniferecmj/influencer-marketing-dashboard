#!/bin/bash

# Daily profile picture scraper for Keystone Cosmetics
# Checks for new influencers and downloads their profile pictures

cd /Users/fionnmurphy/influencer-marketing-dashboard

# Log file with timestamp
LOG_DIR="$HOME/logs/profile-scraper"
mkdir -p "$LOG_DIR"
LOG_FILE="$LOG_DIR/$(date +%Y-%m-%d).log"

echo "========================================" >> "$LOG_FILE"
echo "Profile Picture Scraper - $(date)" >> "$LOG_FILE"
echo "========================================" >> "$LOG_FILE"

# Run the scraper
npm run scrape:profiles keystone-cosmetics >> "$LOG_FILE" 2>&1

EXIT_CODE=$?

if [ $EXIT_CODE -eq 0 ]; then
    echo "✅ Scraper completed successfully" >> "$LOG_FILE"
else
    echo "❌ Scraper failed with exit code $EXIT_CODE" >> "$LOG_FILE"
fi

echo "" >> "$LOG_FILE"
