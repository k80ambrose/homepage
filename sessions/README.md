# Sessions

Work-session log for this repo, maintained by the `/clock-in` and `/clock-out` Claude Code skills (in `.claude/skills/`).

- **`/clock-in [goal]`** reads the most recent summaries here to get caught up, then creates `ACTIVE.md` with the start time and commit.
- **`/clock-out [notes]`** writes a summary named `YYYY-MM-DD-HHMM-<slug>.md` (using the clock-in time) and deletes `ACTIVE.md`.

`ACTIVE.md` only exists while a session is open. This folder isn't part of the Vite build, so none of it is deployed to the site.
