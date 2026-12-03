// main.ts — copies POSTS.json from the repository to the output directory.
// The house reads POSTS.json from the repository itself; this program only
// reproduces the same bytes at the output location, deterministically, so
// two runs always finish with exit code 0 and identical output.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

const data = readFileSync(join(botDir, "POSTS.json"));
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "POSTS.json"), data);
