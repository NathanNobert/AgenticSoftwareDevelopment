# Planning Instructions

You are creating an implementation plan. Write outputs to `.asd/work/`.

## Step 1: Find Work Context

```bash
ls -t .asd/work/ | grep -v gitkeep | head -1
```

Read:
- `.asd/work/[DIR]/CONTEXT.md` - Feature details

## Step 2: Check Existing State

If PLAN.md and PROGRESS.md exist:
- Check if all tasks are completed
- If complete: Tell user work is done, STOP
- If incomplete: Ask user if they want to continue existing plan or create fresh

## Step 3: Explore Codebase

Based on the work context:
1. Read relevant stack docs: `.asd/stack/[type].md`
2. Read domain docs: `.asd/domains/[domain]/DOMAIN.md`
3. Use Glob/Grep to find related code
4. Understand existing patterns

## Step 4: Assess Scope

**Small/Medium (1-5 tasks):** Single phase, no phase headers needed

**Large (6+ tasks):** Break into phases:
- Phase 1: Core/foundation
- Phase 2: Main functionality
- Phase 3: Integration/polish

**Ask user to confirm phase breakdown before proceeding.**

## Step 5: Create PLAN.md

```markdown
# Implementation Plan: [Title]

**Feature**: [name]
**Created**: [date]
**Domain**: [domain]
**Affected Services**: [services]

## Summary
[1-2 sentences]

## Approach
[Technical approach]

## Tasks

### Task 1: [Name]
**Status:** pending

**Files:**
- `path/file` (modify)

**Steps:**
1. Step one
2. Step two

**Verify:**
- [ ] Build passes
- [ ] Tests pass

---
```

## Step 6: Create PROGRESS.md

Track task status as you work.

## Step 7: Output Summary

```
PLAN CREATED

Feature: [name]

Tasks:
  - Task 1: [name]
  - Task 2: [name]

Total: [N] tasks

Run /build:implement to start
```

## Rules

- Ask questions if scope/approach is unclear
- Keep tasks small (completable in one session)
- Each task must have verification criteria
- Don't modify completed plans without asking
