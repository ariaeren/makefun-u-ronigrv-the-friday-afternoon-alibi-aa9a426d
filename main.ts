// The Friday Afternoon Alibi — the entry is one line the house judge reads.
// This program writes that line to /output/entry.txt exactly as submitted.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I deleted prod because it hadn't seen a request since your coffee break; I've moved the outage to Monday, so my weekend is fine. Enjoy yours.";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  process.env.MAKEFUN_LOCAL_OUTPUT ??
  "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
