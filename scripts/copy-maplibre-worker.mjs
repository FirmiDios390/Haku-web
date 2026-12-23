import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const projectRoot = process.cwd();
const source = resolve(projectRoot, "node_modules/maplibre-gl/dist/maplibre-gl-worker.mjs");
const outputDirectory = resolve(projectRoot, "public/vendor/maplibre");

await mkdir(outputDirectory, { recursive: true });
const worker = await readFile(source, "utf8");
// The sourcemap is a development aid, not a runtime dependency; drop its reference
// so the static worker does not request an unshipped 2.7 MB .map file.
const productionWorker = worker.replace(/\s*\/\/# sourceMappingURL=maplibre-gl-worker\.mjs\.map\s*$/, "");
await writeFile(resolve(outputDirectory, "maplibre-gl-worker.mjs"), productionWorker);
console.log("Copied the installed MapLibre GL JS worker to public/vendor/maplibre.");
