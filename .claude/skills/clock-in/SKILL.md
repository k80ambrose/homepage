---
name: clock-in
description: Start a work session on this repo. Reads past session summaries in sessions/ to get caught up, then records a clock-in time. Use when the user says "clock in", "start a session", or runs /clock-in.
disable-model-invocation: true
argument-hint: "[optional goal for this session]"
---

# Clock in

Start a new work session and get caught up on previous ones. Session records live in `sessions/` at the repo root.

## Steps

1. **Check for an open session.** If `sessions/ACTIVE.md` already exists, a previous session was never clocked out. Tell the user when it started and ask whether to:
   - clock out of it first (run the clock-out steps from `.claude/skills/clock-out/SKILL.md`), or
   - discard it and start fresh.

   Don't continue until they choose.

2. **Get caught up.** List the summaries in `sessions/` (files named `YYYY-MM-DD-HHMM-*.md`, excluding `README.md` and `ACTIVE.md`) and sort them newest first.
   - Read the **3 most recent** in full.
   - Skim the titles of older ones. Read one only if it looks relevant to the user's stated goal.
   - If there are no summaries yet, say this is the first tracked session.

3. **Check the repo state.** Run `git status --short`, `git log --oneline -10` and `git rev-parse --short HEAD`. Note any commits made since the last session's end commit, which means work happened outside a tracked session.

4. **Record the clock-in.** Get the time with `date "+%Y-%m-%d %H:%M %Z"` and write `sessions/ACTIVE.md`:

   ```markdown
   # Active session

   - **Clocked in:** <date output>
   - **Start commit:** <short hash>
   - **Branch:** <current branch>
   - **Goal:** <$ARGUMENTS, or what the user says they're working on, or "not stated">

   ## Notes
   <!-- Running notes added during the session (optional) -->
   ```

5. **Brief the user.** Keep it short:
   - Clock-in time
   - **Where things left off:** 2–4 bullets from the latest summary
   - **Open threads / next steps** carried over from recent summaries
   - Anything surprising in the repo state (uncommitted changes, untracked commits)
   - If no goal was given, ask what they want to work on.

During the session, if something worth remembering comes up (a decision, a blocker, a gotcha), you may append a one-line note under `## Notes` in `sessions/ACTIVE.md`.
