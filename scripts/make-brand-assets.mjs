// Builds favicons, app icons and the Open Graph image from the brand SVG
// and the hero photograph. Run after scripts/normalize-images.mjs.
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const pub = path.resolve("public");
const markSvg = fs.readFileSync(path.join(pub, "logo/mark.svg"));

async function iconPng(size) {
  return sharp(markSvg, { density: 384 }).resize(size, size).png().toBuffer();
}

// App icons
fs.writeFileSync(path.join(pub, "icon.svg"), markSvg);
fs.writeFileSync(path.join(pub, "icon-192.png"), await iconPng(192));
fs.writeFileSync(path.join(pub, "icon-512.png"), await iconPng(512));

// Apple touch icon: solid plum canvas, mark inset (no transparency)
const appleMark = await sharp(markSvg, { density: 384 }).resize(132, 132).png().toBuffer();
const apple = await sharp({
  create: { width: 180, height: 180, channels: 4, background: "#2b0a1b" },
})
  .composite([{ input: appleMark, left: 24, top: 24 }])
  .png()
  .toBuffer();
fs.writeFileSync(path.join(pub, "apple-touch-icon.png"), apple);

// favicon.ico: single 64x64 PNG wrapped in an ICO container (supported by all modern browsers)
const icoPng = await iconPng(64);
const header = Buffer.alloc(22);
header.writeUInt16LE(0, 0); // reserved
header.writeUInt16LE(1, 2); // type: icon
header.writeUInt16LE(1, 4); // image count
header.writeUInt8(64, 6); // width
header.writeUInt8(64, 7); // height
header.writeUInt8(0, 8); // palette
header.writeUInt8(0, 9); // reserved
header.writeUInt16LE(1, 10); // colour planes
header.writeUInt16LE(32, 12); // bits per pixel
header.writeUInt32LE(icoPng.length, 14); // payload size
header.writeUInt32LE(22, 18); // payload offset
fs.writeFileSync(path.join(pub, "favicon.ico"), Buffer.concat([header, icoPng]));

// Open Graph image 1200x630: hero photo + plum gradient + brand type
const W = 1200;
const H = 630;
const hero = await sharp(path.join(pub, "images/hero-editorial.jpg"))
  .resize(W, H, { fit: "cover", position: "attention" })
  .toBuffer();

const overlay = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="0.4">
      <stop offset="0" stop-color="#220714" stop-opacity="0.94"/>
      <stop offset="0.55" stop-color="#4b0f2c" stop-opacity="0.72"/>
      <stop offset="1" stop-color="#7b1148" stop-opacity="0.25"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#g)"/>
  <circle cx="1080" cy="70" r="260" fill="#e0217a" opacity="0.22"/>
  <text x="82" y="196" font-family="Georgia, 'Times New Roman', serif" font-size="30" letter-spacing="14" fill="#efbb62">UNITOUCH</text>
  <text x="80" y="312" font-family="Georgia, 'Times New Roman', serif" font-size="82" fill="#fff6ef">BEAUTY IS AN</text>
  <text x="80" y="404" font-family="Georgia, 'Times New Roman', serif" font-size="82" font-style="italic" fill="#f7a8c4">EXPERIENCE.</text>
  <text x="82" y="530" font-family="Arial, Helvetica, sans-serif" font-size="25" letter-spacing="5" fill="#f3e2d6">SPA · BEAUTY · GROOMING · SHOP — IKEJA, LAGOS</text>
</svg>`);

await sharp(hero)
  .composite([{ input: overlay }])
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile(path.join(pub, "og-image.jpg"));

console.log("Brand assets written:", fs.readdirSync(pub).join(", "));
