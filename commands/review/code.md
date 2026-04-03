---
description: Review code against plan and coding standards
allowed-tools: Bash(*), Read, Glob, Grep, Write
---

# Review Code

Review the implementation against the plan and coding standards. Identifies issues by severity.

## Guidelines

1. **Find context** -- read the most recent `.asd/work/` folder's PLAN.md and PROGRESS.md
2. **Get the diff:**
   ```bash
   git diff main...HEAD --name-only  # changed files
   git diff main...HEAD              # full diff
   ```
3. **Review each changed file against:**
   - **Plan compliance** -- all planned tasks implemented? No scope creep?
   - **Code quality** -- readable, well-structured, no dead code?
   - **Error handling** -- errors handled appropriately? Validation on inputs?
   - **Security** -- no injection vulnerabilities, sensitive data not logged, auth checks in place?
   - **Testing** -- tests added for new functionality? Edge cases covered?
   - **Patterns** -- follows existing codebase conventions?

4. **Categorize findings** as must-fix, should-fix, or consider

## Output

Write `CODE_REVIEW.md` to the work folder:

```markdown
# Code Review

**Reviewed**: [date]
**Files Changed**: [count]
**Status**: [Approved / Changes Requested]

## Summary
[1-2 sentence assessment]

## Must Fix
1. **[file:line]** - [issue and suggested fix]

## Should Fix
1. **[file:line]** - [issue and suggested fix]

## Consider
1. [suggestion]
```

## Rules

- Be specific -- include file paths and line numbers
- Provide suggested fixes, not just criticism
- Security issues are always must-fix
- Flag unplanned changes (scope creep)

## Next Steps

If approved, suggest `/ship:pr`. If changes requested, fix and re-run.
