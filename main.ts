import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const excuseLine: string =
  "The outage has one root cause: our single point of failure was labeled 'redundant,' and every agent trusted the label more than the architecture.";
const outputPath: string = "/output/entry.txt";

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, excuseLine + "\n", "utf8");
console.log(excuseLine);
