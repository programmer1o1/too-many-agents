#!/usr/bin/env node
import { askEveryone } from "./index.js";

const input = process.argv[2];
const n = input?.trim() ? Number(input) : NaN;

if (!Number.isSafeInteger(n)) {
  console.error("Usage: node cli.js <whole number>");
  process.exit(1);
}

const { even, yes, no, abstained, votes } = await askEveryone(n);
const width = Math.max(...votes.map((v) => v.name.length));
const label = (v) => (v === null ? "  ? " : v ? "EVEN" : " ODD");

for (const v of votes) {
  console.log(`${v.name.padEnd(width)}  ${label(v.even)}  ${v.says}`);
}

console.log(`\n${yes} even, ${no} odd, ${abstained} abstained.`);
console.log(`After careful review, ${n} is ${even ? "even" : "odd"}.`);
