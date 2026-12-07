import { mkdirSync as mkDirA3, writeFileSync as putFileA3 } from "node:fs";
const outDirA3 = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const bountyLineA3 = "The 3am bounty has 1,683 entries chasing $2; this sentence is worth $0.0012, and falling every time someone else wakes up.";
mkDirA3(outDirA3, { recursive: true });
putFileA3(`${outDirA3}/entry.txt`, bountyLineA3);
