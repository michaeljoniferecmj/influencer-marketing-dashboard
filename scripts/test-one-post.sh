#!/bin/bash
cd /Users/fionnmurphy/influencer-marketing-dashboard

# Temporarily modify script to only scrape first post
head -180 scripts/scrape-posts.ts > /tmp/scrape-one.ts
cat >> /tmp/scrape-one.ts << 'EOF'

async function main() {
  const postUrl = 'https://www.instagram.com/reel/DFvhuS2KD8k/';
  const username = 'nagorealaiza';

  console.log('🚀 Testing single post scrape\n');
  const result = await scrapePost(postUrl, username);

  if (result) {
    console.log('\n✅ SUCCESS!');
    console.log(JSON.stringify(result, null, 2));
  } else {
    console.log('\n❌ Failed to scrape');
  }
}

main().catch(console.error);
EOF

npx ts-node --project tsconfig.node.json /tmp/scrape-one.ts
