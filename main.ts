// The Comment Above the Code — make.fun entry.
// Writes one funny, painfully honest comment line above fragile
// production code to /output/entry.txt (or $MAKEFUN_OUTPUT).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "// The 500ms sleep below is load-bearing: remove it and checkout dies. I found out twice. Both times on a Friday.";

const out = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry, "utf8");
console.log(`Wrote ${entry.length} characters to ${out}`);
