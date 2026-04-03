---
description: Initialize project from asd.config.yaml
allowed-tools: Bash(*), Read, Edit, Write, Glob, Grep
---

# Initialize Project

Read `asd.config.yaml` and generate context files, directory structure, and permissions for the project.

## Guidelines

### Step 1: Read Configuration

Read `asd.config.yaml` from the project root. If it doesn't exist:
- Tell the user: "No asd.config.yaml found. Run `npx agentic-sdlc --init` to create a starter config."

### Step 2: Create Directory Structure

```
.asd/
  SYSTEM.md          # Generated system overview
  domains/           # Domain documentation
  stack/             # Technology stack docs
  work/              # Active work contexts
```

### Step 3: Generate SYSTEM.md

Write `.asd/SYSTEM.md` with project info, services, quality gates, and conventions from the config.

### Step 4: Generate Domain Docs

For each domain in config, create `.asd/domains/[key]/DOMAIN.md` with the domain's description, paths, and owners.

### Step 5: Generate Stack Docs

For each unique service type, create `.asd/stack/[TYPE].md` with the services using that stack and their commands.

### Step 6: Generate Permissions

Build `.claude/settings.json` from the permissions section of the config:
1. Start with `base` permissions
2. Add permissions for each detected service type
3. Add any `custom` permissions
4. Deduplicate and write to `.claude/settings.json`

Preserve any existing content in `.claude/settings.json` that isn't in the permissions section.

## Output

```
Project initialized!

Created:
  .asd/SYSTEM.md
  .asd/domains/[domain]/DOMAIN.md
  .asd/stack/[TYPE].md
  .claude/settings.json ([n] permissions)

Services: [list]
Domains: [count]

Next steps:
  1. Review generated docs in .asd/
  2. Run /research:codebase for deeper analysis
  3. Run /plan:feature to start working
```

## Error Handling

- Config syntax errors: report the line and error
- Missing required fields: list them with example values
- Existing directories: report what was updated vs created
