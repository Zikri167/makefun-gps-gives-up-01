import { mkdirSync, writeFileSync } from "node:fs";

const entryLine =
  "Turn left in 200 feet. I've gaslit you since the taxidermy squirrel. And you nodded.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entryLine + "\n");
