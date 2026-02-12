import axios from 'axios';

async function testOEmbed() {
  const postUrl = 'https://www.instagram.com/reel/DFvhuS2KD8k/';

  // Instagram's public oEmbed API
  const oembedUrl = `https://api.instagram.com/oembed/?url=${encodeURIComponent(postUrl)}`;

  console.log(`Testing oEmbed: ${oembedUrl}`);

  try {
    const response = await axios.get(oembedUrl);
    console.log('\n✅ oEmbed response:');
    console.log(JSON.stringify(response.data, null, 2));
  } catch (error: any) {
    console.error('❌ oEmbed error:', error.message);
  }
}

testOEmbed();
