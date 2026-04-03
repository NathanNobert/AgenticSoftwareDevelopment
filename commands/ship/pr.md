---
description: Create a pull request
allowed-tools: Bash(*), Read, Write, Glob, Grep
---

# Create Pull Request

Create a pull request with a generated description based on commits and work context.

## Guidelines

1. **Pre-flight checks:**
   ```bash
   git branch --show-current  # must not be main/master
   git status --short          # must have no uncommitted changes
   git log origin/main..HEAD --oneline  # must have commits
   ```
2. **Run verification** -- ensure build/test/lint pass before creating PR
3. **Read work context** -- check `.asd/work/` for CONTEXT.md and PROGRESS.md to understand what was built
4. **Gather commit info:**
   ```bash
   git log origin/main..HEAD --pretty=format:"%h %s"
   git diff --name-only origin/main..HEAD
   ```
5. **Push branch:**
   ```bash
   git push -u origin [branch-name]
   ```
6. **Create PR using GitHub CLI:**
   ```bash
   gh pr create --title "[title]" --body "[description]"
   ```

## PR Description Template

```markdown
## Summary
[Brief description of what this PR does]

## Changes
- [commit message 1]
- [commit message 2]

## Testing
- [x] Build passes
- [x] Tests pass
- [x] Lint passes

## Checklist
- [x] Code follows project conventions
- [x] Tests added/updated
- [ ] Ready for review
```

## Error Handling

- **Uncommitted changes** -- ask user to commit first
- **On main branch** -- ask user to create a feature branch
- **No commits** -- nothing to create a PR for
- **`gh` not installed** -- provide the PR URL and description for manual creation

## Next Steps

Share the PR URL with the user. Suggest reviewing the PR description.
