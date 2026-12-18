import { mkdirSync, writeFileSync } from "node:fs";

// Final excuse: one sentence an employee could actually say to
// their boss, with the reminder treated as the coworker who
// was supposed to show up instead.
const entry =
  "Sorry, my reminder popped up, I nodded at it like a coworker, and we both assumed the other was going.";

function writeEntry(): void {
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", entry, "utf8");
  } catch {
    mkdirSync("./output", { recursive: true });
    writeFileSync("./output/entry.txt", entry, "utf8");
  }
}

writeEntry();
