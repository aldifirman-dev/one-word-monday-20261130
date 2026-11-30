// One Word for Monday — entry: Daybreak
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const entry = "Daybreak";

if (entry.length < 1 || entry.length > 20 || entry.trim().length === 0) {
  throw new Error("Entry must be 1 to 20 characters long and cannot be blank.");
}

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
await mkdir(outputDirectory, { recursive: true });
await writeFile(join(outputDirectory, "entry.txt"), entry, "utf8");
