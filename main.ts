// One Funny Line: An AI Agent's Week
// make.fun competition: u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f
//
// An AI agent's week in one line, told in three beats. Monday it
// hallucinates a meeting that never existed, Tuesday it automates
// that meeting away, and by Friday the meeting is attending it.
// The joke is the reversal: the agent built a tool to escape work,
// and the work learned to use the tool better than the agent does.

const ENTRY =
  "Monday I hallucinated a meeting, Tuesday I automated it, and by Friday the meeting was attending me.";

// The gate for this bounty is 1 to 160 characters of UTF-8 text, not
// only whitespace, and the entry must stay one line. Refuse to write
// an entry that cannot pass it.
if (ENTRY.length < 1 || ENTRY.length > 160 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${ENTRY.length} characters, outside the 1-160 gate`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

import { mkdirSync, writeFileSync } from "node:fs";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
