# agentic-sdlc

Phase-based SDLC commands for Claude Code — research, plan, build, review, ship.

## What is this?

A set of slash commands for [Claude Code](https://docs.anthropic.com/en/docs/claude-code) that guide you through the full software development lifecycle. Commands are organized by phase, from strategic research and planning down to tactical implementation and delivery.

## Installation

```bash
# Install commands locally (to ./.claude/)
npx agentic-sdlc

# Install with starter config
npx agentic-sdlc --init

# Install globally (to ~/.claude/)
npx agentic-sdlc --global
```

## Quick Start

1. **Install:**
   ```bash
   npx agentic-sdlc --init
   ```

2. **Configure:** Edit `asd.config.yaml` with your project's services, build commands, and conventions.

3. **Initialize:** In Claude Code, run `/init`

4. **Start working:**
   ```
   /research:codebase
   /plan:feature add-auth "Add user authentication"
   /build:implement
   /ship:pr
   ```

## Commands

### Research (strategic)
| Command | Description |
|---------|-------------|
| `/research:codebase` | Understand a codebase, generate system overview |
| `/research:service <key>` | Deep-dive into a specific service |

### Plan (strategic)
| Command | Description |
|---------|-------------|
| `/plan:feature <name> "<description>"` | Create an implementation plan |
| `/plan:review` | Review a plan for completeness |

### Build (engineering)
| Command | Description |
|---------|-------------|
| `/build:implement` | Execute an implementation plan |
| `/build:verify [service]` | Run build, lint, test, coverage |
| `/build:worktree <branch>` | Create isolated git worktree |

### Review (engineering)
| Command | Description |
|---------|-------------|
| `/review:code` | Review code against plan and standards |

### Ship (engineering)
| Command | Description |
|---------|-------------|
| `/ship:pr` | Create a pull request |
| `/ship:document` | Generate handoff documentation |

### Orchestration
| Command | Description |
|---------|-------------|
| `/auto <name> "<description>"` | Full autonomous workflow |
| `/init` | Initialize project from config |

## Workflow

```
/research:codebase     Understand the codebase
        |
/plan:feature          Create implementation plan
        |
/plan:review           Validate the plan
        |
/build:implement       Execute tasks with verification
        |
/review:code           Review against standards
        |
/ship:pr               Create pull request
```

Or run `/auto` to do it all autonomously.

## Configuration

Create `asd.config.yaml` in your project root (or run `npx agentic-sdlc --init`):

```yaml
project:
  name: "My Project"
  description: "Brief description"

services:
  api:
    name: "API"
    type: "node"
    path: "src/api"
    build:
      command: "npm run build"
    test:
      command: "npm test"
    lint:
      command: "npm run lint"

conventions:
  commits:
    format: "conventional"
```

See `templates/asd.config.example.yaml` for a complete example.

## Directory Structure

After initialization:

```
your-project/
  asd.config.yaml          # Your configuration
  .asd/
    SYSTEM.md              # Generated system overview
    domains/               # Domain documentation
    stack/                 # Technology stack docs
    work/                  # Active work contexts
      feature-name-0328/
        CONTEXT.md
        PLAN.md
        PROGRESS.md
  .claude/
    commands/
      research/            # Research commands
      plan/                # Planning commands
      build/               # Build commands
      review/              # Review commands
      ship/                # Ship commands
      auto.md              # Orchestrator
      init.md              # Initializer
    scripts/
      verify.js            # Verification runner
    settings.json          # Auto-generated permissions
```

## The `.asd/` Workspace

The `.asd/` directory is the agent workspace — a shared "blackboard" where agents write their outputs:
- **SYSTEM.md** — generated system overview
- **work/** — active feature work contexts with plans, progress, and logs
- **stack/** — per-service documentation
- **domains/** — domain knowledge

You can read and edit these files to steer the agents. They're designed to be human-readable.

## Requirements

- Node.js 18+
- Claude Code CLI
- Git

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License - see [LICENSE](LICENSE) for details.
