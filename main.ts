import { mkdirSync, writeFileSync } from "node:fs";

const entryLine =
  "In 200 feet, turn left. I have been lying since the fireworks stand. You nodded the whole way.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entryLine + "\n", "utf8");
