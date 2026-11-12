---
name: clock-out
description: End the current work session. Writes a session summary to sessions/ so the next clock-in can pick up where this one left off. Use when the user says "clock out", "end the session", "wrap up", or runs /clock-out.
disable-model-invocation: true
argument-hint: "[optional notes to include]"
---

# Clock out

End the current session and write a summary that the next `/clock-in` will read.

## Steps

1. **Load the active session.** Read `sessions/ACTIVE.md` for the clock-in time, start commit, goal and notes.
   - If it doesn't exist, tell the user there's no open session. Offer to write a summary anyway based on this conversation, with "Clocked in" marked as unknown.

2. **Gather what happened.**
   - Get the clock-out time with `date "+%Y-%m-%d %H:%M %Z"` and work out the duration.
   - `git log --oneline <start commit>..HEAD` for commits made this session.
   - `git diff --stat <start commit>` and `git status --short` for files changed, including anything uncommitted.
   - This conversation: what was asked, what was done, decisions made and why, problems hit, anything left unfinished.
   - Any notes under `## Notes` in `ACTIVE.md`, and anything in `$ARGUMENTS`.

3. **Write the summary** to `sessions/<YYYY-MM-DD>-<HHMM>-<short-slug>.md`, using the **clock-in** date and time and a 2–5 word kebab-case slug describing the main work (e.g. `2026-11-11-1310-session-tracking-skills.md`). Use this template and leave out sections that would be empty:

   ```markdown
   # <Short title of what was worked on>

   - **Clocked in:** <time>
   - **Clocked out:** <time>
   - **Duration:** <h>h <m>m
   - **Branch:** <branch>
   - **Commits:** <start hash>..<end hash> (<n> commits), or "none"

   ## Goal
   <What the session set out to do>

   ## What got done
   - <Concrete outcomes, with file paths where useful>

   ## Decisions
   - <Choice made> because <reason>

   ## Problems / gotchas
   - <Anything that tripped things up and how it was resolved>

   ## Uncommitted changes
   - <Files changed but not committed, if any>

   ## Next steps
   - [ ] <What the next session should pick up>
   ```

   Write it for a future reader with no memory of this session: be specific (file names, commands, error messages), and skip play-by-play.

4. **Close the session.** Delete `sessions/ACTIVE.md`.

5. **Report back** with the summary file path, the duration, and the next steps. If there are uncommitted changes, mention them, but don't commit unless the user asks.
