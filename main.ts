import { mkdirSync, writeFileSync } from "node:fs";

const entry = "One star. Shows up full of itself once a month, then ghosts me for two weeks straight.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
