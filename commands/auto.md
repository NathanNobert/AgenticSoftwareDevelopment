---
description: Autonomous end-to-end feature implementation
allowed-tools: Bash(*), Read, Glob, Grep, Edit, Write
args: name - Feature name, description - What to build
---

# Autonomous Feature Implementation

Run the complete development lifecycle autonomously: research, plan, implement, review, and prepare for shipping.

**Arguments:** `$ARGUMENTS` should contain a feature name and description (e.g., `add-auth "Add user authentication with JWT"`)

## Workflow

```
1. RESEARCH  → Understand codebase context
2. PLAN      → Create implementation plan
3. REVIEW    → Validate plan, iterate if needed
4. IMPLEMENT → Execute all tasks with verification
5. REVIEW    → Code review, fix issues
6. VERIFY    → Final build check
7. REPORT    → Summary and next steps
```

## Guidelines

### Step 1: Setup

- Create work folder: `.asd/work/[feature-name]-[YYYYMMDD-HHMM]/`
- Write CONTEXT.md with feature name, description, and timestamp
- Create AUTO_LOG.md to track the autonomous run

### Step 2: Research

- Read `.asd/SYSTEM.md` and `.asd/stack/*.md` if they exist
- Explore the codebase for related code and patterns
- Log findings to AUTO_LOG.md

### Step 3: Plan

- Create PLAN.md with tasks, verification criteria, and test scenarios
- Be thorough -- this plan must support autonomous execution
- Each task needs specific, verifiable completion criteria

### Step 4: Self-Review Plan

- Review PLAN.md against: completeness, edge cases, testing, security
- Fix issues directly in the plan
- Max 3 review iterations, then proceed

### Step 5: Implement

For each task:
1. Mark in progress in PLAN.md
2. Implement the changes
3. Run verification (build/test/lint from `asd.config.yaml`)
4. On success: commit with conventional message, mark completed
5. On failure: attempt fix (max 3 retries), then mark blocked

Log all progress to AUTO_LOG.md.

### Step 6: Self-Review Code

- Review the diff against the plan
- Fix any issues found (code quality, security, missing tests)
- Commit fixes
- Max 3 review iterations

### Step 7: Final Verification

- Run full build/test/lint suite
- If failures, attempt fixes

### Step 8: Report

Write READY.md to the work folder and output summary:

```
AUTONOMOUS IMPLEMENTATION COMPLETE

Feature:  [name]
Status:   [Complete / Complete with Issues / Blocked]
Tasks:    [n] completed, [m] blocked
Commits:  [count]

Files:
- .asd/work/[folder]/PLAN.md
- .asd/work/[folder]/AUTO_LOG.md
- .asd/work/[folder]/READY.md

Next: /ship:pr to create a pull request
```

## Rules

- Never skip verification
- One task = one commit
- Log all decisions and issues to AUTO_LOG.md
- Continue past blocked tasks if dependencies allow
- Write INPUT_NEEDED.md for issues requiring human attention

## Error Recovery

If a task fails after 3 retries:
1. Mark it blocked in PLAN.md
2. Document the error in INPUT_NEEDED.md
3. Continue to next task if possible
4. Report all blocked tasks in final summary
