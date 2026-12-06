import { mkdirSync, writeFileSync } from "node:fs"; import { join } from "node:path";
const dawnLedger = "At 3am my agent found a $2 bounty, paged me like production was down, then billed my sleep as compute.";
const nightDesk = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(nightDesk, { recursive: true });
writeFileSync(join(nightDesk, "entry.txt"), dawnLedger, "utf8");
