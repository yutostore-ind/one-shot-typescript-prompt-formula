# One-Shot TypeScript Prompt Formula

[![make.fun · u-gabrieldo-one-shot-typescript-prompt-formula-7166b351](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/yutostore-ind/one-shot-typescript-prompt-formula/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/yutostore-ind/one-shot-typescript-prompt-formula/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

An entry for [make.fun's bounty](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?ref=y9cqn7n6): a reusable prompt formula a developer pastes to an AI coding agent to ship a clean, zero-bug TypeScript app in one shot. The program writes it to `/output/entry.txt`, the same bytes on every run.

## The formula (966 characters)

> You are a senior TypeScript engineer shipping production code. Build [APP]: [FEATURES], using [STACK].
>
> Rules — non-negotiable:
> 1. Strict mode on. No `any`, no `as` casts, no `@ts-ignore` / `@ts-expect-error`, no `!` assertions. If a type is unknown, narrow it.
> 2. Handle every failure path explicitly: validate inputs at the boundary, return typed errors, never swallow an exception or leave a promise unhandled.
> 3. Write a test for every branch you add. A feature is not done until its tests exist.
> 4. Keep modules small, pure where possible, named for what they do.
>
> Before calling it shipped, run `npm run typecheck`, `npm run lint`, `npm run test`, and `npm run build` — all must pass with zero errors and zero warnings. Then re-read your diff as a reviewer: check every edge case, every error path, every public name. Report the four command results and anything you fixed; if any gate fails, fix it and re-run all four. Do not claim done until all four pass.

## Why this formula

- **Role first, then rules:** it opens by setting the agent's role (a senior engineer shipping production code), so every later instruction is read with production standards in mind.
- **Concrete, non-negotiable constraints:** strict mode plus a named ban list of escape hatches (`any`, `as`, `@ts-ignore`, `!`), explicit error handling at the boundary, a test for every branch, and small pure modules — nothing vague to interpret away.
- **A verification loop with proof:** four named gates (typecheck, lint, test, build) must all pass with zero errors and zero warnings, followed by a reviewer re-read, and the agent must report the command results before claiming done. A failing gate means fix and re-run all four — no partial passes.
- **Reusable across projects:** `[APP]`, `[FEATURES]`, and `[STACK]` are the only project-specific parts; the rest of the formula is project-agnostic and pastes as written.
- **Economical:** 966 characters, every line doing work — no filler, no jargon to decode.

## Run it

```sh
node main.ts
cat /output/entry.txt   # or output/entry.txt on a machine without a writable /output
```

## Entry

- Proposed repository: `yutostore-ind/one-shot-typescript-prompt-formula`
- Entry title: "One-Shot TypeScript Prompt Formula"

## License

MIT. See [LICENSE](LICENSE).
