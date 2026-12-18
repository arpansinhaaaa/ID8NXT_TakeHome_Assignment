# The first hour with a coding agent

A one-hour, hands-on introduction for developers who have never used one.

You'll go from an empty folder to your first working change made with a coding
agent — a small, real feature, in a real repo, with tests that prove it works.
No slides, no prior experience with agents, nothing to install but the agent
itself.

**About 45 minutes, plus 15 for the solo exercise. Time from clone to
seeing the tests run: under three minutes.**

What's in this repository:

| File | What it is |
| --- | --- |
| `SUBMISSION.md` | a one-screen map of what was built and where to look |
| `README.md` | this tutorial |
| `PROGRAM.md` | a four-week plan for taking a whole team from this hour to daily practice |
| `docs/WALKTHROUGH_SCRIPT.md` | a word-for-word script, if you want to present this hour live |
| `docs/TALK_ABSTRACT.md` | a conference-talk version of this material |
| `src/` | a small task board API — your playground for the hour |

The tutorial below uses [Codex CLI](https://developers.openai.com/codex/cli),
OpenAI's terminal agent. The loop it teaches — **brief, review, verify, ship** —
is the same in every coding agent; only the command you type differs.

---

## Step 0 — What you're about to work with (2 minutes)

A coding agent is a program you brief in plain English. It reads your
repository, edits files, runs commands, and reports back — in your terminal,
in your repo, with you watching.

Think of it as a very fast, very literal new teammate: brilliant at mechanical
work, blind to anything you didn't say out loud. Two consequences follow, and
they shape this entire hour:

1. **Give it precise goals.** "Make these three tests pass" beats "improve the
   API."
2. **Review everything.** It proposes; you decide. Nothing ships that you
   didn't read and didn't verify.

The engineer stays you. The agent is leverage, not leadership.

The project itself is deliberately small: a task board API, pure Node.js, zero
dependencies. Three of its nine tests are **failing on purpose** — they
describe a feature that doesn't exist yet: filtering the board with
`GET /tasks?status=done` or `?status=todo`. Those three red tests are your
spec, and making them pass with the agent is your first working change.

## Step 1 — Install the agent (5 minutes)

You need three things: Node 22 or newer (`node --version` checks), git, and a
ChatGPT account (Plus, Pro, Business, Edu, or Enterprise) or an OpenAI API
key.

```bash
npm install -g @openai/codex
```

(Alternatives: `curl -fsSL https://chatgpt.com/codex/install.sh | sh`, or
`brew install --cask codex` on macOS.)

Now run it:

```bash
codex
```

The first time, it asks you to **Sign in with ChatGPT** — do that, and you'll
land in a small terminal UI showing the model, your working directory, and a
prompt line. That's the whole installation. Press `Ctrl+C` to exit for now.

> If your company hasn't set up agent access yet, sign in with a personal
> account for this hour; the workflow you're learning doesn't change.

## Step 2 — Clone and run (2 minutes)

```bash
git clone https://github.com/arpansinhaaaa/ID8NXT_TakeHome_Assignment.git
cd ID8NXT_TakeHome_Assignment
npm test
```

There is no `npm install` on purpose: the project has zero dependencies, and
the tests open no network ports — they run anywhere Node runs, including
inside an agent's sandbox.

You should see nine tests, six passing and three failing. Trimmed, the output
looks like this (times will differ):

```
✔ GET /tasks starts empty (1.0385ms)
✔ POST /tasks creates a task (0.605541ms)
✔ POST /tasks without a title is rejected (0.076917ms)
✔ POST /tasks/:id/done marks a task done (0.100375ms)
✔ POST /tasks/:id/done returns 404 for a missing task (0.087417ms)
✔ unknown routes return a 404 (0.055625ms)
✖ GET /tasks?status=done returns only the tasks that are done (1.646583ms)
✖ GET /tasks?status=todo returns only the tasks that are not done (0.159916ms)
✖ GET /tasks?status=bogus is rejected with a helpful error (0.132333ms)
ℹ tests 9
ℹ pass 6
ℹ fail 3
```

**That red suite is not a bug. It's your ticket.** Every failure is in
`src/status-filter.test.js`, and together those three tests fully describe the
feature you're about to have an agent build: filter the board, reject filters
that don't make sense.

If you want to see the API at work before touching anything:

```bash
npm run demo
```

That seeds a board in memory and prints the requests and responses — no server
required.

## Step 3 — Look before you prompt (5 minutes)

You're about to delegate. Delegation works better when you know what "done"
looks like, so spend five minutes with three files:

1. **`src/status-filter.test.js`** — the spec. Three tests, each with a
   comment explaining what it wants. This is the most precise description of
   the feature that exists.
2. **`src/app.js`** — where the change will land. The whole API is one
   `handle()` function that turns a request into a response. Find the
   `GET /tasks` branch; that's the ten-or-so lines your agent is about to
   change.
3. **`AGENTS.md`** — the file coding agents read before they touch a repo.
   It states this project's conventions: don't add dependencies, never edit a
   test to make it pass, keep diffs small. Any repo can have one — you can
   ask an agent to draft yours with `/init`.

Optional, if you like seeing things live: in one terminal run `npm start`,
then from another:

```bash
curl -s -X POST http://localhost:3000/tasks -H 'content-type: application/json' -d '{"title":"Try the filter"}'
curl -s "http://localhost:3000/tasks?status=todo"
```

(The quoting here is for macOS and Linux shells, as in every `curl` in this
tutorial. On Windows, use `curl.exe` and double quotes around the JSON.)

The second command should return your new task — even though you asked for
`todo` — because the query string is currently ignored. That silence is the
gap your first change will close. (`Ctrl+C` stops the server; restarting
resets the board.)

One habit to adopt right now: **prompt from a clean tree**. Run `git status`
before you brief the agent. If your working tree is clean, `git restore .` is
a complete, free undo for whatever happens next.

## Step 4 — Your first prompt (10 minutes)

From the project directory, start the agent:

```bash
codex
```

> The first time you start it in a folder, Codex asks how much it may do
> without asking you, and it may begin read-only until you trust the
> directory. For this hour, trust the project directory: it's a fresh clone,
> every change stays inside it, and git is your undo.

Paste this, word for word:

```
Read AGENTS.md first. Then: the tests in src/status-filter.test.js describe
a filter feature that isn't implemented yet. Make those tests pass with the
smallest change you can. Don't modify any test file. Run npm test to check
your work and tell me the result.
```

Every sentence earns its place, and this is the anatomy of a good brief:

| Sentence | Why it's there |
| --- | --- |
| Read AGENTS.md first | gives the agent your conventions before it writes a line |
| the tests describe a feature that isn't implemented | tells it the shape of the work |
| make those tests pass with the smallest change you can | sets the finish line and discourages rewrites |
| don't modify any test file | protects the spec |
| run npm test and tell me the result | makes it verify before it reports |

Then watch. In a version-controlled folder, current Codex works inside the
directory on its own — you'll see it read the files, edit `src/app.js`, and
run `npm test` as it goes, pausing only for work outside the directory or
anything that needs network access. **Read the diff as it appears, like it's
a pull request from someone you barely know** — because it is. Three questions:

1. Is this what I asked for?
2. Is it smaller — or bigger — than I expected?
3. Could I explain it in a code review?

You should see roughly a dozen lines, all inside the `GET /tasks` branch: a
read of `url.searchParams.get("status")`, a rejection when it isn't `done` or
`todo`, and two filters. If you see anything else — a new dependency, a
renamed variable, a touched test — say so immediately.

Two brakes are always yours: `Esc` stops the turn, and — because Step 3 put
you on a clean tree — `git restore .` undoes everything. That's not a
workaround; it's the design.

> If you'd rather approve every single edit before it happens, `/permissions`
> tightens the leash. Both settings are defensible. What isn't defensible is
> not reading what changed.

## Step 5 — Verify like an engineer (5 minutes)

Never take an agent's summary at face value. Two commands, in this order:

```bash
npm test
```

Expected:

```
ℹ tests 9
ℹ pass 9
ℹ fail 0
```

Then look at exactly what changed in your name:

```bash
git diff
```

You should see one hunk in `src/app.js`, all inside the `GET /tasks` branch —
nothing else. The agent's report is its opinion; the tests and the diff are
the facts.

Finally, make it real. In one terminal: `npm start`. From another:

```bash
curl -s -X POST http://localhost:3000/tasks -H 'content-type: application/json' -d '{"title":"Ship the weekly report"}'
curl -s -X POST http://localhost:3000/tasks -H 'content-type: application/json' -d '{"title":"Book the offsite"}'
curl -s -X POST http://localhost:3000/tasks/1/done
curl -s "http://localhost:3000/tasks?status=done"
```

That last line should return one task, not two (timestamps will differ):

```
[{"id":1,"title":"Ship the weekly report","done":true,"createdAt":"2026-12-17T09:14:02.123Z"}]
```

Tests prove it; curl makes it yours. Stop the server with `Ctrl+C`.

## Step 6 — Ship it (3 minutes)

The change is verified, so it's yours to commit:

```bash
git switch -c filter-tasks-by-status
git add -A
git commit -m "Add status filter to GET /tasks"
```

(You could have asked the agent to do this too — but your first commit is
worth typing yourself, with a diff you have personally read above it.)

On a real team, this is where you'd push, open a pull request, and write one
line that will save your reviewer an argument: *what the agent did, and what
you verified yourself.*

## Step 7 — Solo: your second change (15 minutes)

The guided part is over. Pick one, no help, same loop:

**Option A — delete.** Add `DELETE /tasks/:id`. It removes a task and returns
the deleted task with status 200; unknown ids get 404. Write the test first in
`src/app.test.js`.

**Option B — reopen.** Add `POST /tasks/:id/reopen`, the mirror of the `done`
route: sets `done` back to false, returns the task, 404 for unknown ids.

**Option C — limit.** Add `?limit=N` to `GET /tasks`: at most `N` tasks.
Anything that isn't a positive whole number gets 400 with a helpful error.

Reuse the brief that worked, with the shape changed:

```
Read AGENTS.md first. Add <your feature>. Write the test first in
src/app.test.js, then the smallest implementation that passes it. Don't
modify existing tests. Run npm test and tell me the result.
```

When the whole suite is green — your new tests included — you've done the
entire loop alone. That's the hour.

## What just happened

You ran a loop that every agent session is some version of:

```
look → brief → review → verify → ship
```

What you learned that will outlast this repo:

- **A failing test is the best brief you'll ever write.** It's a goal the
  agent can't misread and a finish line it can check by itself.
- **The diff is where trust is built.** Small briefs make small diffs, and
  small diffs get honest reviews.
- **Verification isn't optional.** `npm test`, `git diff`, and one real
  request against a real server — the agent reports, you confirm.

## When it goes wrong

It will. That's normal; here's the playbook:

| Symptom | What to do |
| --- | --- |
| The change looks wrong | Say so in plain English: "No — keep the error format the tests expect. Revert and try again." |
| The agent edited a test to make it pass | "Revert that edit. Tests are the spec. Change the code instead." |
| It's stuck, or looping on the same mistake | `Esc` interrupts the turn. Then give it a smaller task. |
| You have no idea what it just did | `git diff`. If it's unfixable: `git restore .` — clean tree, full undo. |
| Login or account trouble | The [Codex docs](https://developers.openai.com/codex) cover sign-in and API keys. |
| Tests fail before you prompt at all | Check `node --version` — you need 22 or newer. |

Menus and keystrokes drift between agent versions. The loop doesn't.

## Where this hour goes next

You've done one person's first hour. If the goal is a team — say, an
engineering group about to adopt agents for the first time —
[`PROGRAM.md`](PROGRAM.md) turns this hour into a four-week program, with a
way to know each week actually worked.

For presenting this material live, there's a word-for-word script in
[`docs/WALKTHROUGH_SCRIPT.md`](docs/WALKTHROUGH_SCRIPT.md), and a conference
abstract in [`docs/TALK_ABSTRACT.md`](docs/TALK_ABSTRACT.md).

## How I checked this submission

- Every command in this README that touches this repository — clone, test,
  demo, diff, branch, commit — was run, in order, from a fresh clone. The
  Codex CLI steps follow the official install and sign-in flow in the
  [Codex docs](https://developers.openai.com/codex/cli).
- The three red tests are satisfiable: I implemented the filter by hand,
  watched the suite go 9/9, then reverted so you get the red state.
- The suite was verified on Node 22 and Node 25.
- The tests bind no sockets and need no network, so they run inside
  sandboxed agent environments — a reviewer's agent can check this repo
  without leaving its sandbox.
- The live `npm start` + `curl` walkthrough was verified against a real
  server on port 3000.
- A reviewer who had never seen this repo followed the tutorial cold and
  flagged every place a newcomer could trip; those spots were fixed.

## One thing I'd change

The guided task hands you a spec that's already perfect — three failing
tests, written for you, exactly describing the feature. That's the fastest
route to a first success, but it's not the shape of daily work, where requests
arrive vague ("the board gets noisy — do something about it") and *you* have
to turn them into a spec. If I revised this hour, the solo exercise would be
a deliberately underspecified ticket: you write the failing tests yourself,
then hand your own spec to the agent. The second hour should teach
spec-writing. That's where the leverage is.
