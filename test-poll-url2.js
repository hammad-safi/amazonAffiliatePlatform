const https = require('https');

const title = "AMD Ryzen 7 Pro 8700G";
const imageSubject = `${title} CPU processor chip die, square semiconductor chip with gold pins on bottom, electronics component`;
const seed = title.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
const imagePrompt = `professional studio product photography of ${imageSubject}, pure white background, soft studio lighting, ultra high quality, macro detail shot`;
const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(imagePrompt)}?width=800&height=800&seed=${seed}&nologo=1&enhance=true`;

console.log("Fetching:", url);

https.get(url, (res) => {
  console.log('statusCode:', res.statusCode);
  console.log('headers:', res.headers);
}).on('error', (e) => {
  console.error(e);
});
