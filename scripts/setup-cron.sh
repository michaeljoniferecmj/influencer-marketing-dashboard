#!/bin/bash

# Setup script for daily profile picture scraper cron job

SCRIPT_PATH="/Users/fionnmurphy/influencer-marketing-dashboard/scripts/cron-scrape-profiles.sh"

echo "🔧 Setting up daily profile picture scraper..."
echo ""

# Check if cron job already exists
if crontab -l 2>/dev/null | grep -q "cron-scrape-profiles.sh"; then
    echo "⚠️  Cron job already exists!"
    echo "Current cron jobs:"
    crontab -l | grep "cron-scrape-profiles.sh"
    echo ""
    read -p "Do you want to replace it? (y/n) " -n 1 -r
    echo ""
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        echo "Cancelled."
        exit 0
    fi
    # Remove existing cron job
    crontab -l | grep -v "cron-scrape-profiles.sh" | crontab -
fi

# Add new cron job (runs daily at 6:00 AM)
(crontab -l 2>/dev/null; echo "0 6 * * * $SCRIPT_PATH") | crontab -

echo "✅ Cron job added successfully!"
echo ""
echo "📅 Schedule: Daily at 6:00 AM"
echo "📁 Script: $SCRIPT_PATH"
echo "📝 Logs: ~/logs/profile-scraper/"
echo ""
echo "To view your cron jobs:"
echo "  crontab -l"
echo ""
echo "To remove this cron job later:"
echo "  crontab -l | grep -v 'cron-scrape-profiles.sh' | crontab -"
echo ""
echo "To test the script manually:"
echo "  $SCRIPT_PATH"
echo ""
