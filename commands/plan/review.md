---
description: Review an implementation plan for completeness and quality
allowed-tools: Bash(*), Read, Glob, Grep, Write
---

# Review Plan

Validate an implementation plan for completeness, edge cases, and quality before implementation begins.

## Guidelines

1. **Find the plan** -- look in `.asd/work/` for the most recent work folder, read `PLAN.md` and `CONTEXT.md`
2. **Explore related code** -- use Glob/Grep to verify the plan references correct files and follows existing patterns
3. **Review against checklist:**
   - All requirements from CONTEXT.md addressed?
   - All affected files identified?
   - Task dependencies correct?
   - Error handling considered?
   - Edge cases identified?
   - Test scenarios comprehensive?
   - Security implications reviewed?
   - Follows existing codebase patterns?
4. **Categorize findings** as must-fix (blocking), should-fix (important), or consider (nice-to-have)

## Output

Write `PLAN_REVIEW.md` to the work folder:

```markdown
# Plan Review

**Reviewed**: [date]
**Status**: [Approved / Needs Changes]

## Summary
[1-2 sentence assessment]

## Must Address
1. [Issue and suggested fix]

## Should Address
1. [Issue and suggested fix]

## Consider
1. [Suggestion]

## Missing Edge Cases
- [Edge case]

## Missing Test Scenarios
- [Scenario]
```

## Rules

- Be thorough but practical -- focus on issues that would cause bugs or rework
- Suggest specific fixes, not just problems
- Reference actual code patterns from the codebase

## Next Steps

If approved, suggest `/build:worktree` for isolation then `/build:implement`. If changes needed, update PLAN.md and re-run.
