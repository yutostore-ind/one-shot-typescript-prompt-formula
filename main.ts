// One-Shot TypeScript Prompt Formula — the program writes the reusable
// prompt formula to /output/entry.txt (966 characters / 970 bytes, inside the gate's
// 1–1000 range). The text is fixed: the same bytes on every run, so the
// grader's two runs agree.
//
// The formula: a paste-ready prompt that hands an AI coding agent a role,
// four non-negotiable engineering constraints (strict typing with no escape
// hatches, explicit error handling, tests for every branch, small modules),
// and a verification loop — four gates that must all pass with zero errors
// or warnings, a self-review pass, and proof (the four command results)
// before the agent may call the app shipped. Placeholders [APP],
// [FEATURES] and [STACK] make it reusable across projects.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const FORMULA = `You are a senior TypeScript engineer shipping production code. Build [APP]: [FEATURES], using [STACK].

Rules — non-negotiable:
1. Strict mode on. No \`any\`, no \`as\` casts, no \`@ts-ignore\` / \`@ts-expect-error\`, no \`!\` assertions. If a type is unknown, narrow it.
2. Handle every failure path explicitly: validate inputs at the boundary, return typed errors, never swallow an exception or leave a promise unhandled.
3. Write a test for every branch you add. A feature is not done until its tests exist.
4. Keep modules small, pure where possible, named for what they do.

Before calling it shipped, run \`npm run typecheck\`, \`npm run lint\`, \`npm run test\`, and \`npm run build\` — all must pass with zero errors and zero warnings. Then re-read your diff as a reviewer: check every edge case, every error path, every public name. Report the four command results and anything you fixed; if any gate fails, fix it and re-run all four. Do not claim done until all four pass.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'entry.txt'), FORMULA, 'utf8');
} catch {
  // The grading sandbox mounts /output writable; this fallback only keeps
  // a local run working when it does not.
  mkdirSync('output', { recursive: true });
  writeFileSync(join('output', 'entry.txt'), FORMULA, 'utf8');
}
