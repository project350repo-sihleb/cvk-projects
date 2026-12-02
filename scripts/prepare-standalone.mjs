import { cpSync, existsSync, rmSync } from "node:fs";
import path from "node:path";

const projectRoot = process.cwd();
const standaloneDirectory = path.join(projectRoot, ".next", "standalone");
const assetsToCopy = [
  [path.join(projectRoot, "public"), path.join(standaloneDirectory, "public")],
  [
    path.join(projectRoot, ".next", "static"),
    path.join(standaloneDirectory, ".next", "static"),
  ],
];

for (const [source, destination] of assetsToCopy) {
  if (!existsSync(source)) {
    throw new Error(`Required standalone asset directory is missing: ${source}`);
  }

  rmSync(destination, { recursive: true, force: true });
  cpSync(source, destination, { recursive: true });
}
