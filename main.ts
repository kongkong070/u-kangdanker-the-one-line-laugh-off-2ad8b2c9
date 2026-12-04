import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";

// The entry: one funny line, written to /output/entry.txt.
// Gate: UTF-8 text, 1 to 200 characters, not only whitespace.
const LINE =
  "I asked my GPS for the scenic route, and it drove me past my ex's house — apparently scenery is subjective.";

// Guard the gate before writing: 1-200 characters, not only whitespace.
function validate(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${line.length}`);
  }
  if (!line.trim()) {
    throw new Error("entry must not be only whitespace");
  }
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";

validate(LINE);

// Clear only the output directory's children: the grader mounts /output
// as a bind mount, so removing the directory itself throws EBUSY.
mkdirSync(outputDir, { recursive: true });
for (const child of readdirSync(outputDir)) {
  rmSync(`${outputDir}/${child}`, { recursive: true, force: true });
}

writeFileSync(`${outputDir}/entry.txt`, LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${outputDir}/entry.txt`);
