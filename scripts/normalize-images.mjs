// Re-encodes every image in public/images as a real, web-sized JPEG.
// Some generated files arrive as PNG data with a .jpg extension, which breaks
// caching and bloats pages; this normalises them all in place.
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const dir = path.resolve("public/images");
const files = fs.readdirSync(dir).filter((f) => /\.(jpe?g|png)$/i.test(f));

let before = 0;
let after = 0;
for (const file of files) {
  const full = path.join(dir, file);
  const input = fs.readFileSync(full);
  before += input.length;
  const meta = await sharp(input).metadata();
  const isWide = meta.width && meta.width < 700 && meta.height && meta.height > meta.width;
  const out = await sharp(input)
    .rotate()
    .resize({ width: 1400, height: 1400, fit: "inside", withoutEnlargement: true })
    .jpeg({ quality: 80, mozjpeg: true })
    .toBuffer();
  fs.writeFileSync(full, out);
  after += out.length;
  console.log(
    `${file.padEnd(26)} ${meta.format} ${meta.width}x${meta.height} -> jpeg ${out.length} bytes${isWide ? " (portrait)" : ""}`
  );
}
console.log(`\n${files.length} files, ${(before / 1048576).toFixed(1)} MB -> ${(after / 1048576).toFixed(1)} MB`);
