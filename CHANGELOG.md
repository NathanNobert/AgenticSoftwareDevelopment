# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-03-28

### Breaking Changes

- **Renamed** from `@clarity/claude` to `agentic-sdlc`
- **Config file** renamed from `clarity.config.yaml` to `asd.config.yaml`
- **Workspace directory** renamed from `.clarity/` to `.asd/`
- **Commands reorganized** from `/cc:*` prefix to phase-based prefixes:
  - `/research:codebase`, `/research:service`
  - `/plan:feature`, `/plan:review`
  - `/build:implement`, `/build:verify`, `/build:worktree`
  - `/review:code`
  - `/ship:pr`, `/ship:document`
  - `/auto`, `/init`

### Removed

- Azure DevOps specific commands (`pull-work-item`, `create-work-item`, `status`)
- Azure DevOps MCP integration
- DOCX document generation (`documentation-user-guide`, `documentation-testing-scenarios`, `documentation-technical-guide`)
- Azure Pipelines CI/CD configuration
- `docx` npm dependency

### Added

- Phase-based command structure (research, plan, build, review, ship)
- GitHub Actions CI/CD workflow
- Generic, provider-agnostic workflow (GitHub CLI for PRs)
- Simplified agent commands (guidelines-based, not procedural scripts)
- Open-source ready (MIT license, public npm)

### Changed

- CLI installer now handles multi-directory command structure
- Verification script reads `asd.config.yaml`
- All commands simplified from 100-300 lines to 30-80 lines
- PR creation uses `gh` CLI instead of ADO MCP

[1.0.0]: https://github.com/nathannobert/AgenticSoftwareDevelopment/releases/tag/v1.0.0
