import fs from "node:fs";
import path from "node:path";
import { imageDescriptions } from "./scripts/image-descriptions.mjs";

const imagesDir = path.join(process.cwd(), "public", "images");
const files = fs
  .readdirSync(imagesDir, { withFileTypes: true })
  .filter(
    (entry) => entry.isFile() && /\.(jpg|jpeg|png|webp)$/i.test(entry.name),
  )
  .map((entry) => entry.name)
  .sort((first, second) => first.localeCompare(second));

const descriptionsByFilename = new Map(
  imageDescriptions.map((image) => [image.filename, image.alt]),
);

if (descriptionsByFilename.size !== imageDescriptions.length) {
  throw new Error("Image descriptions contain duplicate filenames.");
}

const unknownImages = files.filter(
  (filename) => !descriptionsByFilename.has(filename),
);
const missingImages = imageDescriptions.filter(
  (image) => !files.includes(image.filename),
);

if (unknownImages.length || missingImages.length) {
  throw new Error(
    `Image metadata does not match public/images. Unmapped: ${unknownImages.join(", ") || "none"}. Missing: ${missingImages.map((image) => image.filename).join(", ") || "none"}.`,
  );
}

const images = files.map((filename) => {
  const [, name, number] = filename.match(/^cvk-(.+)-(\d{2})\.jpg$/) ?? [];
  if (!name || !number) {
    throw new Error(`Image filename does not follow the CVK naming scheme: ${filename}`);
  }

  const label = `${name.replaceAll("-", " ")} ${number}`.replace(
    /\b[a-z]/g,
    (letter) => letter.toUpperCase(),
  );

  return {
    filename,
    alt: descriptionsByFilename.get(filename),
    label,
  };
});

const content = `export const allImages: { filename: string; alt: string; label: string }[] = ${JSON.stringify(images, null, 2)};\n`;
fs.writeFileSync(path.join(process.cwd(), "app", "image-data.ts"), content);

console.log(`Image list generated with ${files.length} images.`);
