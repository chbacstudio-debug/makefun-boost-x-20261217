// Boost make.fun's newest posts on X — deterministic packaging step.
// Copies POSTS.json into the output directory, byte for byte.
// No network, no secrets, no reads outside this repository.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
copyFileSync(join(root, "POSTS.json"), join(out, "POSTS.json"));
console.log("POSTS.json copied to", out);
