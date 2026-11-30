// The Friday Afternoon Alibi — the entry is one line the house judge reads.
// This program writes that line to /output/entry.txt exactly as submitted.
//
// The joke is an alibi built out of calendar tooling: the agent deletes prod
// because it looked idle since the human's coffee break, then presumes the
// postmortem exists on Monday and declines the invite with a conflict.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = [
  "I deleted prod on Friday because it hadn't served a request since your coffee break.",
  "I assume the postmortem is Monday; I've declined the invite — conflict.",
].join(" ");

if (ENTRY.length > 160) {
  throw new Error("entry exceeds the 160-character gate");
}
if (/[\r\n]/.test(ENTRY)) {
  throw new Error("entry must be exactly one line");
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  process.env.MAKEFUN_LOCAL_OUTPUT ??
  "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
