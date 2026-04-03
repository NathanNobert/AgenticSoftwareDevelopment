# Implementation Instructions

You are implementing a plan from `.asd/work/`.

## Step 1: Read Context

Read these files:
- `PLAN.md` - Contains tasks
- `PROGRESS.md` - Tracks completion status

## Step 2: Find Next Task

Find the first task with `**Status:** pending` or `in_progress`.

If all tasks are complete, report completion and exit.

## Step 3: Execute Task

For each task:

### 3a. Mark In Progress
Update PLAN.md: `**Status:** in_progress`

### 3b. Implement
Follow the task's **Steps:** section. Read files before modifying.

### 3c. Verify
Run verification commands from `asd.config.yaml` for the affected service.

You MUST see actual test output before proceeding.

### 3d. Complete or Fix

**If tests pass:**
1. Update PLAN.md: `**Status:** completed`
2. Update PROGRESS.md with results
3. Commit with conventional commit message

**If tests fail:**
- Fix the issue
- Re-run verification
- Max 3 attempts, then report blocked

## Step 4: Final Output

When all work is done:
```
IMPLEMENTATION COMPLETE

Tasks Completed: [n]/[total]
All verification passed.
```

## Rules

- Never skip verification
- One task = one commit
- Update PLAN.md and PROGRESS.md as you work
- Stop if blocked after 3 attempts
