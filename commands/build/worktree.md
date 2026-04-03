---
description: Create a git worktree for isolated development
allowed-tools: Bash(*), Read, Write
args: name - Branch/feature name
---

# Create Worktree

Create a git worktree for isolated feature development so you can work on multiple features in parallel.

**Arguments:** `$ARGUMENTS` should contain a branch name (e.g., `feature/add-auth`)

## Guidelines

1. **Determine branch name** -- use the argument, or derive from the most recent `.asd/work/` folder
2. **Set worktree path** -- place it adjacent to the main repo: `../[repo-name]-worktrees/[branch-name]`
3. **Create the worktree:**
   ```bash
   mkdir -p ../[repo]-worktrees
   git worktree add -b [branch] ../[repo]-worktrees/[branch] # new branch
   # or
   git worktree add ../[repo]-worktrees/[branch] [branch]    # existing branch
   ```
4. **Copy local config files** -- find and copy `appsettings.local.json`, `.env.local`, etc. from main repo to worktree (preserving directory structure)
5. **Verify** -- confirm the worktree exists and is on the correct branch

## Output

Write `WORKTREE.md` to the relevant `.asd/work/` folder:

```markdown
# Worktree: [branch]

**Main repo**: [path]
**Worktree**: [absolute path]
**Branch**: [name]
**Created**: [date]

## Switch to worktree
cd [worktree-path]

## Remove worktree later
git worktree remove [worktree-path]
git branch -d [branch]
```

Report the worktree path and branch to the user.

## Next Steps

Suggest `/build:implement` to start working in the worktree.
