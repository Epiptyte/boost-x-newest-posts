// main.ts — copies POSTS.json from the repository to the output directory.
// The house reads POSTS.json from the repository itself; this program only
// reproduces the same bytes at the output location, deterministically, so
// two runs always finish with exit code 0 and identical output.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

const data = readFileSync(join(botDir, "POSTS.json"));
let parsed: unknown;
try {
  parsed = JSON.parse(data.toString("utf8"));
} catch {
  console.error("error: POSTS.json is not valid JSON");
  process.exit(1);
}
const isUrl = (value: string): boolean => {
  try {
    new URL(value);
    return true;
  } catch {
    return false;
  }
};
const posts =
  typeof parsed === "object" && parsed !== null
    ? (parsed as { posts?: unknown }).posts
    : undefined;
if (
  !Array.isArray(posts) ||
  !posts.every((post) => typeof post === "string" && isUrl(post))
) {
  console.error(
    'error: POSTS.json must be an object with a "posts" array of URL strings'
  );
  process.exit(1);
}
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "POSTS.json"), data);
