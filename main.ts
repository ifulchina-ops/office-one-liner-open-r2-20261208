import { writeFileSync, mkdirSync } from "node:fs";
const line = "My calendar says 'focus time' but my inbox says otherwise.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line.trim() + "\n");
