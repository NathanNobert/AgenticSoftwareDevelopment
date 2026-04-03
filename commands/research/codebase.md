---
description: Understand a codebase and generate system overview
allowed-tools: Bash(*), Read, Glob, Grep, Write
---

# Research Codebase

Analyze the full codebase to understand its architecture, services, patterns, and conventions. Generates `.asd/SYSTEM.md` as a reference for other agents.

## Guidelines

1. **Read the config** if `asd.config.yaml` exists -- extract project info, services, domains
2. **Explore the repo structure** -- top-level directories, build files, package managers, entry points
3. **Identify services** -- what are the buildable/deployable units? What tech stack does each use?
4. **Identify patterns** -- how is code organized? What frameworks, conventions, and testing approaches are used?
5. **Check for existing documentation** -- README, docs/, architecture decision records

## Output

Write `.asd/SYSTEM.md` with:

```markdown
# [Project Name] System Overview

Generated on [date]

## Project
- **Name**: [name]
- **Description**: [description]
- **Repository**: [url]

## Services
### [Service Name]
- **Type**: [language/framework]
- **Path**: `[path]`
- **Build**: `[command]`
- **Test**: `[command]`

## Architecture
[High-level architecture description]

## Conventions
[Commit format, branch strategy, code style]

## Quality Gates
[What checks run before commit/PR]
```

Also write per-service stack docs to `.asd/stack/[service-key].md` if multiple services exist.

## Next Steps

Suggest the user run `/research:service <key>` for deeper analysis of specific services, or `/plan:feature` to start planning work.
