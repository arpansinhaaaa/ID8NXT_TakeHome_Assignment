# What's in this repository

A take-home for a DevRel role: **the first hour a developer should spend with
a coding agent — designed, built, and checked end to end.**

| Deliverable | Where it lives | What it is |
| --- | --- | --- |
| A sample project a developer can clone and run in under ten minutes | `src/` | A zero-dependency Node task board API: `git clone`, `npm test`, done in under a minute. Three of its nine tests fail on purpose — they are the spec for the tutorial's change. |
| A step-by-step tutorial, from nothing to a first working change | `README.md` | Install the agent, see the red suite, brief it, read the diff, verify with tests and curl, commit — then a solo second change with no help. |
| A one-page four-week program, with a way to know it worked | `PROGRAM.md` | Baseline metrics before week 1, one measurable bar per week, and a decision made on evidence in week 4. |
| Stretch: a 3–5 minute walkthrough video | `docs/WALKTHROUGH_SCRIPT.md` | A timed, word-for-word script so the walkthrough can be recorded in one take. |
| Stretch: a conference talk abstract | `docs/TALK_ABSTRACT.md` | A 25-minute talk version of the same material. |

**How it was checked** is documented at the bottom of `README.md`: every repo
command was run from a fresh clone, the red tests were proven satisfiable by
implementing and reverting the feature, the suite was verified on Node 22 and
25, and an independent reviewer followed the tutorial cold.

**One thing I'd change** is also at the bottom of `README.md`: the guided task
hands you a spec that is already perfect, and real work never arrives that
way. The next revision would teach spec-writing.

Start with `README.md`. Everything runs on Node 22+ with zero dependencies;
there is nothing to install except the agent itself.
