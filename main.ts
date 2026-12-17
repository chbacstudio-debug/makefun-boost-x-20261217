// CHBAC entry for the make.fun Boost X bounty.
// Reads the entered post list, sanity-checks every address, and
// stages an identical copy for the grader. Pure local file work:
// no network calls, no environment secrets, no randomness.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const listFile = join(here, "POSTS.json");
const document_: unknown = JSON.parse(readFileSync(listFile, "utf8"));
const entries =
  document_ !== null && typeof document_ === "object" && "posts" in document_
    ? (document_ as { posts: unknown }).posts
    : undefined;
const addressPattern = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/[0-9]+$/;
if (!Array.isArray(entries) || entries.length === 0) {
  throw new Error("POSTS.json needs a non-empty posts array");
}
for (const entry of entries) {
  if (typeof entry !== "string" || !addressPattern.test(entry)) {
    throw new Error(`not an X post address: ${String(entry)}`);
  }
}
const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
copyFileSync(listFile, join(destination, "POSTS.json"));
// Echo each entered address so the run log is self-describing.
for (const entry of entries) console.log("boosting:", entry);
console.log(`staged ${entries.length} entered posts into ${destination}`);
