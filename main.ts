// Astro Dodge — program/v1 entrypoint (Node 22, stdlib only).
// Copies POST.json from the repository root to the output directory
// the grader hands us (MAKEFUN_OUTPUT_DIR), or ./out when run locally.
// The post itself is the entry: the house reads the X post from POST.json.

import { copyFileSync, mkdirSync, chmodSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "out");

mkdirSync(outDir, { recursive: true, mode: 0o755 });
const src = join(here, "POST.json");
// Validate the link file before copying: it must be a JSON object
// with a url string, so a broken placeholder fails loudly here,
// not silently in the grader.
const parsed = JSON.parse(readFileSync(src, "utf8")) as { url?: unknown };
if (typeof parsed !== "object" || parsed === null
  || typeof parsed.url !== "string" || !parsed.url.startsWith("https://")) {
  throw new Error("POST.json must be a JSON object with a https url string");
}
const dest = join(outDir, "POST.json");
copyFileSync(src, dest);
chmodSync(dest, 0o644);
chmodSync(outDir, 0o755);

const bytes = statSync(dest).size;
console.log("POST.json -> " + dest + " (" + bytes + " bytes)");
