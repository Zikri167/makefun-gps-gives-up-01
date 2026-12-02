import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "In 200 feet, turn left. I have been lying since the fireworks stand.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
