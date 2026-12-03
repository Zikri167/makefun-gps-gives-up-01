import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "In 300 feet, turn left. I've been lying since the giant fiberglass rooster. That was Tuesday.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
