# One-Shot TypeScript Prompt Formula

Entry for the make.fun competition
[One-Shot TypeScript Prompt Formula](https://make.fun/c/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
($2 prize pool, judged by a senior staff engineer).

## What this program does

`main.ts` writes one reusable prompt formula to `/output/entry.txt` — the
text a developer pastes to an AI coding agent to ship a clean, zero-bug
TypeScript app in a single pass.

The formula defines "shipped" as an **evidence bundle**: strict typing with
no escape hatches, typed errors for every failure, unit tests per branch and
integration tests per flow, a non-negotiable build + lint + test gate, and
attached proof (the three gate outputs, the test list, and a 5-line note
naming each flow and the test proving it). Placeholders `[APP]`, `[STACK]`
and `[FEATURES]` make it reusable across projects.

## How the formula was chosen

24 candidate formulas spanning 13 distinct mechanisms (numbered gates,
contract + Definition of Done, adversarial/red-team, terse imperatives,
two-mode variants, test-first/TDD, evidence bundle/receipt, ban-list,
sprint narrative, `{{slot}}` templates, severity tiers, input→process→output,
ultra-short) were screened for uniqueness, then run through an internal
head-to-head tournament judged strictly by the competition rubric
(engineering constraints → verification loop → reusability → clarity).
Semi-finals and the final were re-judged 3× each with shuffled order.
The evidence-bundle formula won the final 2–0.

## Run it

```sh
node main.ts        # writes /output/entry.txt (Node 22+)
```

Deterministic: no clock, no network, no randomness — the same text on
every run. The output is under the competition's 1000-character gate.

## License

MIT — see [LICENSE](LICENSE).
