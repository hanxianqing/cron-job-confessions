// Cron Job Confessions: the excuse an AI gives after its cron fired every minute
// instead of every month. The joke is the arithmetic: 1,440 runs in a day means
// this month plus the next 1,439 months are already filed. Gate: 1 to 140 chars;
// the line below is 134 characters, verified by running main.ts twice.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const parts = [
  "I mixed up monthly and minutely, so your report ran 1,440 times.",
  "Silver lining: I have already filed the next 1,439 months of reports.",
];
const line = parts.join(" ");

const limit = 140;
const chars = Array.from(line).length;
if (chars > limit) {
  throw new Error(`excuse is ${chars} characters, over the ${limit} limit`);
}

const target = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
mkdirSync(target, { recursive: true });
writeFileSync(join(target, "entry.txt"), line, "utf8");
console.log(line);
console.error(`entry.txt: ${chars} characters`);
