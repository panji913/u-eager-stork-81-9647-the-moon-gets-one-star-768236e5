import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "One star. Shows up full of itself once a month, then ghosts me for two weeks straight.";

// Gate: the entry must be a single line of 1-120 characters, no trailing newline.
if (entry.length < 1 || entry.length > 120) {
  throw new Error(`entry length ${entry.length} is outside the 1-120 gate`);
}
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
