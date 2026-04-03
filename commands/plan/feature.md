---
description: Create an implementation plan for a feature
allowed-tools: Bash(*), Read, Glob, Grep, Write
args: name - Feature name or identifier, description - What to build
---

# Plan Feature

Create a structured implementation plan with tasks, verification criteria, and progress tracking.

**Arguments:** `$ARGUMENTS` should contain a feature name and description (e.g., `add-auth "Add user authentication"`)

## Guidelines

1. **Create work folder**: `.asd/work/[feature-name]-[YYYYMMDD-HHMM]/`
2. **Write CONTEXT.md** with the feature name, description, and date
3. **Explore the codebase** -- read `.asd/SYSTEM.md` and `.asd/stack/*.md` if they exist. Use Glob/Grep to find related code
4. **Assess scope** -- small (1-5 tasks) or large (6+ tasks, break into phases)
5. **Ask the user** to confirm approach if scope is large or ambiguous

## Output

Write `PLAN.md` to the work folder:

```markdown
# Implementation Plan: [Title]

**Feature**: [name]
**Created**: [date]
**Affected Services**: [services]

## Summary
[1-2 sentences]

## Approach
[Technical approach]

## Tasks

### Task 1: [Name]
**Status:** pending

**Files:**
- `path/file` (modify/create)

**Steps:**
1. [Step]
2. [Step]

**Verify:**
- [ ] Build passes
- [ ] Tests pass

---
```

Write `PROGRESS.md` to track status as work proceeds.

## Rules

- Ask questions if scope or approach is unclear
- Keep tasks small -- completable in one session
- Each task must have verification criteria
- Don't modify completed plans without asking

## Next Steps

Suggest `/plan:review` to validate the plan, then `/build:implement` to start.
