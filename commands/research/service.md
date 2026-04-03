---
description: Analyze a specific service's architecture and patterns
allowed-tools: Bash(*), Read, Glob, Grep, Write
argument-hint: <service-key>
---

# Research Service

Deep-dive into a single service to document its architecture, patterns, testing approach, and conventions.

**Arguments:** `$ARGUMENTS` should contain the service key from `asd.config.yaml` (e.g., "api", "web")

## Guidelines

1. **Read config** -- get the service's path, type, build/test/lint commands from `asd.config.yaml`
2. **Explore directory structure** -- map out the top-level layout and key directories
3. **Identify architecture patterns** -- MVC, layered, clean architecture, etc. Look at how code is organized
4. **Sample key files** -- read a controller/route, a service, a model, a test to understand conventions
5. **Document testing approach** -- framework, test location, patterns, coverage setup
6. **Note configuration** -- env files, config files, feature flags, external dependencies

## Output

Write `.asd/stack/[service-key].md` with:

```markdown
# [Service Name] Stack Documentation

Analyzed on [date]

## Overview
**Type**: [type] | **Path**: `[path]`

## Architecture
[Pattern identified, directory structure]

## Key Components
| Type | Location | Count |
|------|----------|-------|
| [Controllers/Routes] | `[path]` | [n] |
| [Services] | `[path]` | [n] |

## Conventions
- Naming: [conventions]
- Error handling: [pattern]
- Logging: [approach]

## Testing
- Framework: [name]
- Location: `[path]`
- Run: `[command]`

## Common Tasks
### Adding a new [component]
1. [Step]
2. [Step]
```

## Next Steps

Suggest `/plan:feature` to start planning work that touches this service.
