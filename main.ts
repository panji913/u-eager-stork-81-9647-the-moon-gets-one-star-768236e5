// The Moon Gets One Star — a one-star review of the Moon, 120 characters max.
// Writes the review to /output/entry.txt, exactly as-is, no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "One star. Shows up full of itself once a month, then ghosts me for two weeks straight.";

if ([...line].length > 120) {
  throw new Error(
    `entry is ${[...line].length} characters, over the 120 limit`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
console.log(`characters: ${[...line].length}`);
