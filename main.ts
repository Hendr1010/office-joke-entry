import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line =
  "The minutes say I volunteered for the project, and I wasn't even in the meeting.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
if (line.length < 1 || line.length > 200) {
  throw new Error("office joke line must be 1-200 characters");
}
writeFileSync(outDir + "/entry.txt", line + "\n", "utf8");
// Read the file back and verify the gate on the bytes actually written,
// not just on the string in memory.
const written = readFileSync(outDir + "/entry.txt", "utf8");
if (written.length < 1 || written.length > 200) {
  throw new Error("written entry.txt must be 1-200 characters");
}
