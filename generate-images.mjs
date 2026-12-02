import fs from "node:fs";
import path from "node:path";

const imagesDir = path.join(process.cwd(), "public", "images");
const files = fs
  .readdirSync(imagesDir, { withFileTypes: true })
  .filter(
    (entry) => entry.isFile() && /\.(jpg|jpeg|png|webp)$/i.test(entry.name),
  )
  .map((entry) => entry.name)
  .sort((first, second) => first.localeCompare(second));

const content = `export const allImages: string[] = ${JSON.stringify(files, null, 2)};\n`;
fs.writeFileSync(path.join(process.cwd(), "app", "image-data.ts"), content);

console.log(`Image list generated with ${files.length} images.`);
