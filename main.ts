import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Continue straight for two miles. I've been guessing since the plastic flamingo. I'll just get out here.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
