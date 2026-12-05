import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Gold, despite yielding nothing: at $3,795 it fell 10% as Bitcoin halved to $43k — a store of value shouldn't need a rescue year.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
