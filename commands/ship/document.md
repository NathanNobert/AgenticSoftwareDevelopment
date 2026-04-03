---
description: Generate handoff documentation for current work
allowed-tools: Bash(*), Read, Write, Glob, Grep
---

# Generate Documentation

Generate a handoff summary for the current work -- useful for shift changes, reviews, or when someone else needs context.

## Guidelines

1. **Read work context** -- find the most recent `.asd/work/` folder, read CONTEXT.md, PLAN.md, PROGRESS.md
2. **Gather git info:**
   ```bash
   git branch --show-current
   git log origin/main..HEAD --pretty=format:"%h %s"
   git diff --name-only origin/main..HEAD
   git status --short
   ```
3. **Identify key decisions** -- review commits and code changes for architectural choices and trade-offs
4. **Check for blockers** -- any tasks marked blocked? Any INPUT_NEEDED.md?

## Output

Write `SUMMARY.md` to the work folder:

```markdown
# Work Summary: [Feature Name]

**Status**: [In Progress / Blocked / Complete]
**Last Updated**: [date]

## Overview
[2-3 sentence summary]

## Completed
- [Task 1]
- [Task 2]

## Remaining
- [Task 3]
- [Task 4]

## Key Decisions
- [Decision]: [rationale]

## Files Changed
| File | Change |
|------|--------|
| `path/file` | [description] |

## Known Issues
- [Issue and workaround]

## How to Continue
1. Pull the branch: `git checkout [branch]`
2. [Next step]
3. [Next step]
```

## When to Use

- Shift change / handoff
- End of day status capture
- Before creating a PR (context for reviewers)
- When blocked (document the blocker)

## Next Steps

If work is complete, suggest `/ship:pr`. If blocked, document what's needed.
