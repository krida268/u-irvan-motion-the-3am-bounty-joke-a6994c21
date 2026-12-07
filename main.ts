import { mkdirSync as alarmMkdir, writeFileSync as alarmWrite } from "node:fs";
const alarmOutDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const alarmEntryText = "23 straight nights I woke my agent at 3am for bounties; tonight it set an alarm for 2:58 to dodge me, so tomorrow mine rings at 2:57.";
alarmMkdir(alarmOutDir, { recursive: true });
alarmWrite(`${alarmOutDir}/entry.txt`, alarmEntryText);
