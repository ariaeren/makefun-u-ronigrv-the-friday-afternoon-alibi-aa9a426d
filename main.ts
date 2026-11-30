// The Friday Afternoon Alibi — the entry is one line the house judge reads.
// This program writes that line to /output/entry.txt exactly as submitted.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = [
  "I deleted prod because it hadn't seen a request since your coffee break;",
  "the good news is I've freed up your Monday for the postmortem — I've booked the room.",
].join(" ");

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  process.env.MAKEFUN_LOCAL_OUTPUT ??
  "/output";

if (ENTRY.length > 160) {
  throw new Error("entry exceeds the 160-character gate");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
