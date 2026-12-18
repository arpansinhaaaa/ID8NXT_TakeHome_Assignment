# From first hour to daily practice

A four-week program for a team adopting coding agents for the first time.

Who it's for: an engineering team — call it 10 to 50 developers — about to
start using coding agents. The only prerequisite is that each of them has done
[the first hour](README.md).

Three principles, and the whole program is these, repeated:

1. **Everyone ships, every week.** No lecture-only weeks. Adoption is a habit,
   and habits are built by shipping.
2. **The quality gates never loosen.** Agent-written code goes through the
   same review and CI as human-written code. Speed is not permission.
3. **Measure against a baseline, not vibes.** Capture the numbers before
   week 1. In week 4 you'll be glad you did.

## Before week 1: the baseline (one afternoon)

- Give everyone **company accounts**, never personal ones, and confirm sign-in
  works on day one — not during week one.
- Record the last month's numbers: median PR cycle time (open → merge),
  change-failure rate, median review turnaround, share of PRs that include
  tests, and a five-minute survey (confidence with the agent, 1–5, plus "biggest
  fear" in one sentence).
- Pick one or two **real** pilot repos with a real backlog. Not a sandbox.

## The four weeks

| Week | Theme | What the team does | How you know it worked |
| --- | --- | --- | --- |
| 1 | The first hour, at scale | Pairs complete the first-hour repo together in a working session. Each developer merges one agent-assisted PR to a low-risk repo. The team drafts its own `AGENTS.md` (an agent can draft it with `/init`; humans edit it) | Every developer finished the hour and merged a PR. The team's own `AGENTS.md` is in main. On the survey, "I could do this alone on Monday" is 4/5 or better for 80% of the team |
| 2 | Real work, small slices | Agents on real backlog tickets: tests, bug fixes, chores, docs. Ten minutes of one standup a week for "prompt of the day" — one that worked, one that didn't. One PR review, as a team, to calibrate what reviewing agent code means | 75%+ of developers shipped 2+ agent-assisted PRs to the real repo. PR cycle time and change-failure rate are no worse than baseline. Nobody is quietly not using it — check the survey, not the theater |
| 3 | Bigger changes, spec first | Multi-file features where the spec is written before the prompt: context, constraints, and the failing test that defines done. Explore-then-edit on unfamiliar code ("explain this module before you change it"). One midweek pair-and-share session | Every pair shipped one spec-first feature. Review rework (PRs sent back) is flat or falling. The specs exist as artifacts a newcomer could read |
| 4 | Norms, numbers, and the decision | The team agrees its norms in writing: what gets reviewed hardest, when to disclose agent assistance in a PR, the `/permissions` defaults, secrets and production-credential rules. Compare the metrics to the baseline. One-page readout to leadership. Decide: expand, adjust, or stop. Name two champions | The norms doc is merged and people can quote it. The before/after numbers are published to the team, not just upward. 80%+ say they'd keep using the agent daily. The decision is written down, with evidence |

## If a week misses its bar

Pause the expansion, keep the quality gates, run a thirty-minute retro, and
repeat the week with the pairs shuffled. A week that fails teaches something a
week that succeeds doesn't: write down what.

This program is a habit change, not a migration. Rolling back is cheap, and
that's a feature, not a failure — the visible exit ramp is what makes it safe
to go fast.

## What success looks like at the end of week 4

- Every developer has merged agent-assisted changes to a real repo, with
  human review, more than once.
- The team has written norms it can quote, and an `AGENTS.md` it actually
  maintains.
- Leadership holds a one-page readout with baseline comparisons, not
  testimonials.
- Most tellingly: nobody says "using AI" anymore. They brief, review, verify,
  and ship.
