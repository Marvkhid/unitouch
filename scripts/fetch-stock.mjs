// Helper: fetches free stock photo candidates from Pexels search pages and
// builds contact sheets so a relevant photo can be picked for each product.
// Usage: node scripts/fetch-stock.mjs collect   -> builds candidate sheets in the OS temp folder
//        node scripts/fetch-stock.mjs apply     -> downloads the picked photos into public/images
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import sharp from "sharp";

const TMP = path.join(os.tmpdir(), "unitouch-stock");
const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36";

export const queries = [
  ["p-clipper-set", "hair clippers"],
  ["p-trimmer", "beard trimmer"],
  ["p-hair-dryer", "hair dryer"],
  ["p-straightener", "hair straightener"],
  ["p-styling-brush", "hair brush"],
  ["p-grooming-cape", "hairdressing accessories"],
  ["p-cleanser", "face cleanser"],
  ["p-moisturiser", "face cream"],
  ["p-sunscreen", "sunscreen"],
  ["p-serum", "serum bottle"],
  ["p-toner", "skincare bottle"],
  ["p-body-lotion", "body lotion"],
  ["p-body-oil", "body oil"],
  ["p-body-scrub", "body scrub"],
  ["p-lipstick", "lipstick"],
  ["p-lip-gloss", "lip gloss"],
  ["p-lip-balm", "lip balm"],
  ["p-lip-oil", "lip care product"],
  ["p-lip-liner", "lip liner"],
  ["p-brush-set", "makeup brushes"],
  ["p-nail-polish", "nail polish"],
  ["p-nail-lamp", "nail lamp"],
  ["p-nail-files", "nail file"],
  ["p-cuticle-kit", "manicure tools"],
  ["p-nail-accessories", "nail accessories"],
  ["p-beauty-kit", "beauty products"],
];

const CANDIDATES = 4;

function curl(url, extra = []) {
  return execFileSync("curl", ["-sL", "--max-time", "40", "-A", UA, ...extra, url], {
    maxBuffer: 64 * 1024 * 1024,
  });
}

async function getSearch(query, limit) {
  const url = `https://www.pexels.com/search/${encodeURIComponent(query)}/`;
  const html = curl(url).toString("utf8");
  const out = [];
  const seen = new Set();
  const re = /<img[^>]+>/g;
  let m;
  while ((m = re.exec(html)) && out.length < limit) {
    const tag = m[0];
    const src = (tag.match(/src="([^"]*)"/) || [])[1] || "";
    const alt = ((tag.match(/alt="([^"]*)"/) || [])[1] || "").replace(/&amp;/g, "&");
    const idMatch = src.match(/photos\/(\d+)\//);
    if (!idMatch) continue;
    const id = idMatch[1];
    if (seen.has(id)) continue;
    seen.add(id);
    out.push({ id, alt, url: `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg` });
  }
  return out;
}

async function collect() {
  fs.mkdirSync(TMP, { recursive: true });
  const all = [];
  for (const [name, query] of queries) {
    let cands = [];
    try {
      cands = await getSearch(query, CANDIDATES);
    } catch (e) {
      console.error("search failed", name, e.message);
    }
    console.log(name, cands.map((c) => `${c.id}:${c.alt}`).join(" | "));
    all.push({ name, query, cands });
  }
  fs.writeFileSync(path.join(TMP, "candidates.json"), JSON.stringify(all, null, 2));

  const CELL = 190;
  const groups = 4;
  const perGroup = Math.ceil(all.length / groups);
  for (let g = 0; g < groups; g++) {
    const slice = all.slice(g * perGroup, (g + 1) * perGroup);
    const rows = slice.length;
    const cols = CANDIDATES;
    const W = cols * CELL + 110;
    const H = rows * (CELL + 24) + 10;
    const layers = [];
    let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">`;
    svg += `<rect width="${W}" height="${H}" fill="#1b1014"/>`;
    for (let r = 0; r < rows; r++) {
      const item = slice[r];
      const y = r * (CELL + 24) + 10;
      svg += `<text x="8" y="${y + 18}" font-family="Arial" font-size="13" fill="#ffd9e6">${item.name.replace("p-", "")}</text>`;
      svg += `<text x="8" y="${y + 42}" font-family="Arial" font-size="11" fill="#c9a5b3">${item.query}</text>`;
      for (let c = 0; c < cols; c++) {
        const cand = item.cands[c];
        if (!cand) continue;
        svg += `<text x="${110 + c * CELL + 6}" y="${y + 16}" font-family="Arial" font-size="13" font-weight="bold" fill="#fff">#${c}</text>`;
        try {
          const buf = await fetchBuffer(`${cand.url}?auto=compress&cs=tinysrgb&w=400`, 15000);
          const thumb = await sharp(buf).resize(CELL - 8, CELL - 8, { fit: "cover" }).jpeg({ quality: 70 }).toBuffer();
          layers.push({ input: thumb, left: 110 + c * CELL + 4, top: y + 22 });
        } catch (e) {
          console.error("thumb failed", cand.id, e.message);
        }
      }
    }
    svg += `</svg>`;
    const sheet = path.join(TMP, `sheet-${g + 1}.jpg`);
    await sharp(Buffer.from(svg))
      .composite(layers)
      .jpeg({ quality: 78 })
      .toFile(sheet);
    console.log("sheet", sheet);
  }
}

async function fetchBuffer(url) {
  return curl(url);
}

async function apply() {
  const picksPath = path.join(TMP, "picks.json");
  const picks = JSON.parse(fs.readFileSync(picksPath, "utf8"));
  const outDir = path.resolve("public/images");
  for (const [name, id] of Object.entries(picks)) {
    const url = `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1200&h=1200&fit=crop`;
    const buf = await fetchBuffer(url);
    const out = path.join(outDir, `${name}.jpg`);
    await sharp(buf).resize(1000, 1000, { fit: "cover" }).jpeg({ quality: 82 }).toFile(out);
    console.log(name, id, fs.statSync(out).size);
  }
}

const mode = process.argv[2] || "collect";
(mode === "apply" ? apply() : collect()).catch((e) => {
  console.error(e);
  process.exit(1);
});
