import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry, my calendar buzzed 'Leave now' at 9:12 while I was already on the stairs, so I went back up to leave properly.";

if (line.trim().length === 0 || line.length > 200 || /[\r\n]/.test(line)) {
  throw new Error("entry must be a single non-empty line of at most 200 characters");
}

const outputDir = "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, `${line}\n`, "utf8");
console.log(`${line} (${line.length} characters)`);
