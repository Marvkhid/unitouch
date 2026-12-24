// Builds review contact sheets into the OS temp folder.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import sharp from "sharp";

const dir = path.resolve("public/images");
const outDir = path.join(os.tmpdir(), "unitouch-sheets");
fs.mkdirSync(outDir, { recursive: true });

const names = fs.readdirSync(dir).filter((f) => f.endsWith(".jpg"));
const groups = [
  ["editorial", names.filter((n) => !n.startsWith("p-"))],
  ["products-1", names.filter((n) => n.startsWith("p-")).slice(0, 13)],
  ["products-2", names.filter((n) => n.startsWith("p-")).slice(13)],
];

for (const [label, files] of groups) {
  const cols = 4;
  const CELL = 230;
  const rows = Math.ceil(files.length / cols);
  const W = cols * CELL;
  const H = rows * (CELL + 22);
  const layers = [];
  let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="#1b1014"/>`;
  for (let i = 0; i < files.length; i++) {
    const x = (i % cols) * CELL;
    const y = Math.floor(i / cols) * (CELL + 22);
    svg += `<text x="${x + 6}" y="${y + 15}" font-family="Arial" font-size="12" fill="#ffd9e6">${files[i].replace(".jpg", "")}</text>`;
    try {
      const thumb = await sharp(path.join(dir, files[i]))
        .resize(CELL - 8, CELL - 8, { fit: "cover" })
        .jpeg({ quality: 68 })
        .toBuffer();
      layers.push({ input: thumb, left: x + 4, top: y + 20 });
    } catch (e) {
      console.error(files[i], e.message);
    }
  }
  svg += "</svg>";
  const out = path.join(outDir, `${label}.jpg`);
  await sharp(Buffer.from(svg)).composite(layers).jpeg({ quality: 76 }).toFile(out);
  console.log(out);
}
