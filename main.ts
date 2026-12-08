// One-Shot TypeScript Prompt Formula — entry program.
//
// Writes the winning prompt formula (tournament champion, pool of 24
// candidates across 13 mechanisms, re-judged final) to /output/entry.txt.
// Deterministic: no clock, no network, no randomness — the same text on
// every run.
import { mkdirSync, writeFileSync } from "node:fs";

const FORMULA =
  "Ship [APP] ([STACK]) in TypeScript. 'Shipped' means an evidence bundle exists: " +
  "- TYPES: strict mode, no `any`/`as`/`!`/ts-ignore; every export typed. " +
  "- ERRORS: typed errors for every failure; no silent catch, no floating promises. " +
  "- TESTS: unit per branch, integration per flow in [FEATURES]. " +
  "- GATE: `tsc --noEmit`, `eslint --max-warnings 0`, `npm test` — all pass. " +
  "- EVIDENCE (attach all): the three gate outputs, the test list, and a 5-line note naming each flow and the test proving it. " +
  "No bundle, no ship. If evidence is missing, the work is unfinished — say so plainly and finish it. " +
  "Swap [APP]/[STACK]/[FEATURES] per project.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORMULA, "utf8");
console.log(`wrote /output/entry.txt (${FORMULA.length} characters)`);
