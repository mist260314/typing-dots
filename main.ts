// Typing Dots, Then Nothing: The One-Liner Contest — make.fun entry,
// written to entry.txt.
//
// The joke needs the whole humiliating arc in one breath: the dots
// appear, vanish, return like they owe you money, and finally leave
// you staring at a silent phone in the small hours. Framing the dots
// as a performer doing encores turns a familiar anxiety into a tiny
// stage show with an audience of one — and the empty stage is the
// punchline, because the message never arrives.
//
// The line is checked against the brief before anything is written:
// one sentence, one line, within the character cap, and carrying the
// concrete details (encores, the bow, the exact late-night time)
// that make the silence sting.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Three encores is the escalation: once is a draft, twice is doubt,
// three times is theatre. The 1:47 timestamp pins the scene to the
// hour when nobody should be applauding a chat window, and spelling
// out "in the morning" keeps the one-sentence check honest — no
// abbreviation periods sneaking in extra full stops.
const LINE =
  "Your typing dots did three encores, took a bow, and left me " +
  "applauding an empty stage at 1:47 in the morning.";

const MAX_CHARS = 200;

// Each rule names what it protects, so a failure says exactly which
// part of the brief the line broke instead of a bare assertion.
const RULES: ReadonlyArray<{ ok: (text: string) => boolean; why: string }> = [
  { ok: (t) => t.length > 0, why: "the line is empty" },
  { ok: (t) => t.length <= MAX_CHARS, why: `over ${MAX_CHARS} characters` },
  { ok: (t) => !/[\r\n]/.test(t), why: "must be one line" },
  { ok: (t) => t.trim() === t, why: "no surrounding whitespace" },
  {
    ok: (t) =>
      t.split(/[.!?]+/).filter((part) => part.trim().length > 0).length === 1,
    why: "exactly one sentence",
  },
  {
    ok: (t) => t.toLowerCase().includes("typing dots"),
    why: "the dots are the subject",
  },
  {
    ok: (t) => t.toLowerCase().includes("encores"),
    why: "the dots must come back more than once",
  },
  {
    ok: (t) => t.toLowerCase().includes("empty stage"),
    why: "the nothing after the dots is the punchline",
  },
  {
    ok: (t) => /\d{1,2}:\d{2} in the morning/.test(t),
    why: "a specific late-night time makes it real",
  },
];

function checkBrief(text: string): void {
  const broken = RULES.filter((rule) => !rule.ok(text)).map((rule) => rule.why);
  if (broken.length > 0) {
    throw new Error(`typing-dots entry rejected: ${broken.join("; ")}`);
  }
}

checkBrief(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`typing-dots: wrote entry.txt (${LINE.length} chars)`);
console.log(LINE);
