# Walkthrough script: the first hour in four minutes

A word-for-word script for recording a 3–5 minute walkthrough, the way you'd
open a room. Built for one take: every command below was run before this
script was written, so you can narrate while the output happens.

## Before you press record

- Terminal font 18pt or bigger, dark theme, window cropped to 16:9.
- A fresh clone of this repo, `npm test` rehearsed once so you know what red
  looks like on your machine.
- The first prompt from the README in your clipboard.
- A second terminal tab ready for `curl`.
- Your close rehearsed: repo URL plus one sentence on where the hour leads.

## The script (timed)

**0:00 — Cold open.** Start recording with `npm test` just run, red lines
visible.

> "In the next four minutes, you'll watch a developer use a coding agent for
> the first time — and you'll see the whole trick of teaching this to a team."

**0:15 — Show the red.** Point at the three failures.

> "Nine tests. Six pass. Three fail — and that's not breakage, it's the plan.
> Those three failing tests are a feature spec the agent can't misread:
> filter the task board by status. For a team of forty, this is the entire
> first exercise. It ships confidence, not slides."

**0:45 — The three files.** Open `src/status-filter.test.js`, then
`src/app.js` scrolled to the `GET /tasks` branch, then `AGENTS.md`.

> "Before we prompt: the spec, the place the change will land, and
> AGENTS.md — the file every agent reads first. The repo's rules, written
> down once, for every developer and every agent after them."

**1:15 — The prompt.** Run `codex`, paste the README's first prompt.

> "Here's the entire brief: read the rules, make the failing tests pass,
> don't touch the tests, check your own work. Four sentences. That's the
> skill. Everything else is review."

**1:45 — The review moment.** When the diff appears, read it out loud as it
goes by.

> "And this is the moment that matters. Read the diff like it's a pull
> request from someone you barely know — because it is. A dozen lines, one
> branch, no surprises. That's the whole review habit, right there."

**2:15 — Green.** The agent runs the tests; nine pass.

> "It verifies itself, and then I verify it. The tests are the facts; the
> agent's summary is its opinion."

**2:30 — Make it real.** `npm start`, then curl with `?status=done` from the
second tab.

> "One real request against a real server. Tests prove it. Curl makes it
> yours."

**3:00 — The habits.** Back to the main terminal.

> "Three habits your team keeps from this hour: give the agent a finish line
> it can check — a failing test. Read every diff, out loud if you have to.
> Verify before you believe. Brief, review, verify, ship."

**3:30 — Close.**

> "This repository is the first hour — tutorial, tests, program outline,
> everything. The four weeks that follow it are in PROGRAM.md. Your first
> hour shouldn't be a demo. It should be a merge."

Total: about 3:45, which leaves comfortable room for a slower pace.

## If something breaks on camera

- The agent pauses to ask for something unexpected: answer it and keep
  talking — that's the guardrails doing their job.
- A test fails mid-recording: narrate it. "This is the loop working" — then
  brief the fix like the README teaches.
- Total failure: cut, `git restore .`, retake from 2:15. Nobody will know.
