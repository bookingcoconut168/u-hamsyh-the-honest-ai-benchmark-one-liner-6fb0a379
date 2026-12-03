import * as fs from "node:fs";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const line = "Our model beats everyone — on the one benchmark we ran, with the axis cropped and the losers left off the slide.";
if (!line.trim()) throw new Error("entry must not be empty");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(`${outDir}/entry.txt`, line, "utf8");
console.log(`wrote ${line.length} chars to ${outDir}/entry.txt`);
