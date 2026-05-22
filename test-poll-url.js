const https = require('https');

const title = "AMD Ryzen 7 Pro 8700G";
const seed = title.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
const imagePrompt = `professional product photography of ${title}, clean white background, studio lighting, high quality, detailed`;
const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(imagePrompt)}?width=800&height=800&seed=${seed}&nologo=1&enhance=true`;

console.log("Fetching:", url);

https.get(url, (res) => {
  console.log('statusCode:', res.statusCode);
  console.log('headers:', res.headers);
}).on('error', (e) => {
  console.error(e);
});
