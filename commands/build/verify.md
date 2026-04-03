---
description: Run build, lint, test, and coverage verification
allowed-tools: Bash(*), Read, Glob, Grep
argument-hint: [service-key] (optional)
---

# Verify

Run the full verification suite (build, lint, test, coverage) for one or all services.

**Arguments:** `$ARGUMENTS` can optionally specify a service key from `asd.config.yaml`

## Guidelines

1. **Read config** -- get service definitions and their build/test/lint commands from `asd.config.yaml`
2. **Determine scope** -- if a service key is given, verify only that service. Otherwise verify all services
3. **Run in order:** build, lint, test (with coverage). If a step fails, skip subsequent steps for that service
4. **Parse results** -- capture pass/fail, test counts, coverage percentages

You can use the verify script if installed:
```bash
node .claude/scripts/verify.js all [service-key]
```

Or run commands directly from the config.

## Output

```
VERIFICATION [PASSED/FAILED]

[Service Name]:
  Build:    [Pass/Fail]
  Lint:     [Pass/Fail]
  Tests:    [Pass/Fail] ([passed]/[total])
  Coverage: [X]% (threshold: [Y]%)

[If failures, show error details]
```

## Next Steps

- All pass: ready for `/ship:pr`
- Failures: fix issues and re-run
