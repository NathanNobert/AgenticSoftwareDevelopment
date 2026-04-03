---
description: Execute an implementation plan
allowed-tools: Bash(*), Read, Glob, Grep, Edit, Write
---

# Implement Plan

Execute the tasks in an implementation plan, verifying each step and committing progress.

## Guidelines

1. **Find the plan** -- look in `.asd/work/` for the most recent work folder, read `PLAN.md` and `PROGRESS.md`
2. **Find the next task** -- first task with `**Status:** pending` or `in_progress`
3. **If all tasks are complete**, report completion and exit

### For each task:

4. **Mark in progress** -- update `**Status:** in_progress` in PLAN.md
5. **Implement** -- follow the task's Steps section. Read files before modifying
6. **Verify** -- run the build/test/lint commands from `asd.config.yaml` for affected services. You MUST see actual output before proceeding
7. **On success:**
   - Update PLAN.md: `**Status:** completed`
   - Update PROGRESS.md
   - Commit with conventional commit message (e.g., `feat(auth): add login endpoint`)
8. **On failure:**
   - Fix the issue and re-verify
   - Max 3 attempts, then report blocked in PROGRESS.md

## Output

After completing available tasks:

```
IMPLEMENTATION PROGRESS

Tasks Completed: [n]/[total]
Status: [Complete / In Progress / Blocked]

Commits:
- [hash] [message]
```

## Rules

- Never skip verification
- One task = one commit
- Update PLAN.md and PROGRESS.md as you work
- Ask the user before starting a new phase (for multi-phase plans)
- Stop if blocked after 3 attempts

## Next Steps

When complete, suggest `/review:code` for code review, then `/ship:pr` to create a pull request.
