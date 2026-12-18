# AGENTS.md

Guidance for AI coding agents working in this repository. These are conventions
to follow, not laws of nature: if a task makes one impossible, say so plainly
instead of quietly working around it.

## Commands

- `npm test` — run the full test suite (`node --test --test-reporter spec`)
- `npm start` — serve the API on http://localhost:3000 (`PORT` to override)
- `npm run demo` — seed a few tasks against a throwaway server and print the results

## The stack (keep it boring)

Plain Node.js (>= 22), ESM modules, zero runtime dependencies.
HTTP via `node:http`, tests via `node:test` and `node:assert/strict`.
Do not add a dependency to make a change.

## Tests are the spec

- Never edit, weaken, or delete a test to make it pass.
- If a test looks wrong, stop and explain instead of changing it.
- New behavior gets a test; write the test first when you can.

## Definition of done

- `npm test` passes — or, if a change intentionally leaves tests red, the
  reason is stated in plain language.
- The diff is the smallest change that solves the whole problem.
- No unrelated formatting, renames, or drive-by fixes.
