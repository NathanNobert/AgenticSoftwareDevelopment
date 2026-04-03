#!/usr/bin/env node

/**
 * Agentic SDLC Verification Runner
 *
 * Cross-platform verification script that runs build, lint, test, and coverage
 * checks based on asd.config.yaml configuration.
 *
 * Usage:
 *   node verify.js <command> [service-key] [options]
 *
 * Commands:
 *   build [service]    Run build for service(s)
 *   lint [service]     Run lint for service(s)
 *   test [service]     Run tests for service(s)
 *   coverage [service] Check coverage for service(s)
 *   all [service]      Run all checks for service(s)
 *
 * Options:
 *   --verbose, -v      Show detailed output
 *   --continue, -c     Continue on failure
 *   --json             Output results as JSON
 */

const { execSync, spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

// Try to load yaml parser, fall back to basic parsing if not available
let yaml;
try {
  yaml = require('yaml');
} catch (e) {
  yaml = null;
}

// ANSI colors
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  dim: '\x1b[2m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  red: '\x1b[31m',
  cyan: '\x1b[36m'
};

// Result symbols
const symbols = {
  pass: `${colors.green}✅${colors.reset}`,
  fail: `${colors.red}❌${colors.reset}`,
  skip: `${colors.yellow}⏭️${colors.reset}`,
  warn: `${colors.yellow}⚠️${colors.reset}`
};

/**
 * Parse YAML file (basic parser if yaml package not available)
 */
function parseYaml(content) {
  if (yaml) {
    return yaml.parse(content);
  }
  // Very basic YAML parser for simple structures
  // This won't handle complex YAML but works for basic config
  console.warn('Warning: yaml package not installed, using basic parser');
  const result = {};
  let currentKey = null;
  let currentIndent = 0;

  for (const line of content.split('\n')) {
    if (line.trim().startsWith('#') || !line.trim()) continue;

    const indent = line.search(/\S/);
    const trimmed = line.trim();

    if (trimmed.includes(':')) {
      const [key, ...valueParts] = trimmed.split(':');
      const value = valueParts.join(':').trim();

      if (value) {
        result[key.trim()] = value.replace(/^["']|["']$/g, '');
      } else {
        result[key.trim()] = {};
        currentKey = key.trim();
      }
    }
  }

  return result;
}

/**
 * Load configuration
 */
function loadConfig() {
  const configPath = path.join(process.cwd(), 'asd.config.yaml');

  if (!fs.existsSync(configPath)) {
    console.error(`${colors.red}Error: asd.config.yaml not found${colors.reset}`);
    console.error('Run /init to create configuration');
    process.exit(1);
  }

  const content = fs.readFileSync(configPath, 'utf8');
  return parseYaml(content);
}

/**
 * Run a command and capture output
 */
function runCommand(command, workingDir, options = {}) {
  const cwd = workingDir ? path.join(process.cwd(), workingDir) : process.cwd();

  const startTime = Date.now();

  try {
    const output = execSync(command, {
      cwd,
      encoding: 'utf8',
      stdio: options.verbose ? 'inherit' : 'pipe',
      timeout: options.timeout || 300000 // 5 minute default timeout
    });

    return {
      success: true,
      output: output || '',
      duration: Date.now() - startTime
    };
  } catch (error) {
    return {
      success: false,
      output: error.stdout || error.stderr || error.message,
      error: error.message,
      duration: Date.now() - startTime
    };
  }
}

/**
 * Parse test results from output
 */
function parseTestResults(output, serviceType) {
  const results = {
    total: 0,
    passed: 0,
    failed: 0,
    skipped: 0
  };

  if (!output) return results;

  // .NET test output parsing
  if (serviceType === 'dotnet') {
    const totalMatch = output.match(/Total tests: (\d+)/i);
    const passedMatch = output.match(/Passed: (\d+)/i);
    const failedMatch = output.match(/Failed: (\d+)/i);
    const skippedMatch = output.match(/Skipped: (\d+)/i);

    if (totalMatch) results.total = parseInt(totalMatch[1]);
    if (passedMatch) results.passed = parseInt(passedMatch[1]);
    if (failedMatch) results.failed = parseInt(failedMatch[1]);
    if (skippedMatch) results.skipped = parseInt(skippedMatch[1]);
  }

  // Jest/Angular output parsing
  if (serviceType === 'angular' || serviceType === 'node') {
    const summaryMatch = output.match(/Tests:\s*(\d+)\s*passed.*?(\d+)\s*total/i);
    const failedMatch = output.match(/(\d+)\s*failed/i);

    if (summaryMatch) {
      results.passed = parseInt(summaryMatch[1]);
      results.total = parseInt(summaryMatch[2]);
    }
    if (failedMatch) {
      results.failed = parseInt(failedMatch[1]);
    }
  }

  // Python pytest output parsing
  if (serviceType === 'python') {
    const summaryMatch = output.match(/(\d+)\s*passed/i);
    const failedMatch = output.match(/(\d+)\s*failed/i);
    const skippedMatch = output.match(/(\d+)\s*skipped/i);

    if (summaryMatch) results.passed = parseInt(summaryMatch[1]);
    if (failedMatch) results.failed = parseInt(failedMatch[1]);
    if (skippedMatch) results.skipped = parseInt(skippedMatch[1]);

    results.total = results.passed + results.failed + results.skipped;
  }

  return results;
}

/**
 * Parse coverage from output or file
 */
function parseCoverage(output, service) {
  let coverage = null;

  // Try to find coverage in output
  const percentMatch = output.match(/(?:coverage|covered):\s*(\d+(?:\.\d+)?)\s*%/i);
  if (percentMatch) {
    coverage = parseFloat(percentMatch[1]);
  }

  // Try to read coverage file
  if (coverage === null && service.test?.coverage?.report_path) {
    const reportPath = service.test.coverage.report_path;

    // Handle glob pattern
    const basePath = reportPath.replace(/\*\*\//g, '');
    const searchPaths = [
      path.join(process.cwd(), basePath),
      path.join(process.cwd(), service.path, basePath)
    ];

    for (const searchPath of searchPaths) {
      if (fs.existsSync(searchPath)) {
        const content = fs.readFileSync(searchPath, 'utf8');

        // Cobertura XML
        if (searchPath.endsWith('.xml')) {
          const lineRateMatch = content.match(/line-rate="([0-9.]+)"/);
          if (lineRateMatch) {
            coverage = parseFloat(lineRateMatch[1]) * 100;
          }
        }

        // LCOV
        if (searchPath.includes('lcov')) {
          const lines = content.split('\n');
          let linesFound = 0;
          let linesHit = 0;

          for (const line of lines) {
            if (line.startsWith('LF:')) {
              linesFound += parseInt(line.substring(3));
            }
            if (line.startsWith('LH:')) {
              linesHit += parseInt(line.substring(3));
            }
          }

          if (linesFound > 0) {
            coverage = (linesHit / linesFound) * 100;
          }
        }

        break;
      }
    }
  }

  return coverage;
}

/**
 * Run verification for a service
 */
function verifyService(service, serviceKey, checks, options) {
  const results = {
    service: serviceKey,
    name: service.name,
    type: service.type,
    checks: {}
  };

  console.log(`\n${colors.bright}Verifying: ${service.name}${colors.reset}\n`);

  // Build
  if (checks.includes('build') && service.build) {
    console.log(`  Building...`);
    const buildResult = runCommand(
      service.build.command,
      service.build.working_dir || '.',
      options
    );

    results.checks.build = {
      status: buildResult.success ? 'pass' : 'fail',
      duration: buildResult.duration,
      output: buildResult.output
    };

    console.log(`  Build: ${buildResult.success ? symbols.pass : symbols.fail} (${buildResult.duration}ms)`);

    if (!buildResult.success && !options.continue) {
      return results;
    }
  }

  // Lint
  if (checks.includes('lint') && service.lint) {
    console.log(`  Linting...`);
    const lintResult = runCommand(
      service.lint.command,
      service.lint.working_dir || service.path,
      options
    );

    results.checks.lint = {
      status: lintResult.success ? 'pass' : 'fail',
      duration: lintResult.duration,
      output: lintResult.output
    };

    console.log(`  Lint: ${lintResult.success ? symbols.pass : symbols.fail} (${lintResult.duration}ms)`);

    if (!lintResult.success && !options.continue) {
      return results;
    }
  }

  // Test
  if (checks.includes('test') && service.test) {
    console.log(`  Testing...`);
    const testResult = runCommand(
      service.test.command,
      service.test.working_dir || '.',
      options
    );

    const testStats = parseTestResults(testResult.output, service.type);

    results.checks.test = {
      status: testResult.success ? 'pass' : 'fail',
      duration: testResult.duration,
      output: testResult.output,
      stats: testStats
    };

    const statsStr = `${testStats.passed}/${testStats.total}`;
    console.log(`  Tests: ${testResult.success ? symbols.pass : symbols.fail} (${statsStr}) (${testResult.duration}ms)`);

    // Coverage
    if (checks.includes('coverage')) {
      const coverage = parseCoverage(testResult.output, service);
      const threshold = service.test?.coverage?.threshold || 80;

      if (coverage !== null) {
        const coveragePass = coverage >= threshold;
        results.checks.coverage = {
          status: coveragePass ? 'pass' : 'fail',
          value: coverage,
          threshold: threshold
        };

        console.log(`  Coverage: ${coveragePass ? symbols.pass : symbols.warn} ${coverage.toFixed(1)}% (threshold: ${threshold}%)`);
      }
    }

    if (!testResult.success && !options.continue) {
      return results;
    }
  }

  return results;
}

/**
 * Main entry point
 */
function main() {
  const args = process.argv.slice(2);

  if (args.length === 0 || args.includes('--help') || args.includes('-h')) {
    console.log(`
${colors.bright}Agentic SDLC Verification Runner${colors.reset}

Usage: node verify.js <command> [service-key] [options]

Commands:
  build [service]    Run build for service(s)
  lint [service]     Run lint for service(s)
  test [service]     Run tests for service(s)
  coverage [service] Check coverage for service(s)
  all [service]      Run all checks for service(s)

Options:
  --verbose, -v      Show detailed output
  --continue, -c     Continue on failure
  --json             Output results as JSON

Examples:
  node verify.js all           # Verify all services
  node verify.js build api     # Build API service only
  node verify.js test ui -v    # Test UI with verbose output
`);
    process.exit(0);
  }

  const command = args[0];
  const serviceKey = args[1] && !args[1].startsWith('-') ? args[1] : null;

  const options = {
    verbose: args.includes('--verbose') || args.includes('-v'),
    continue: args.includes('--continue') || args.includes('-c'),
    json: args.includes('--json')
  };

  // Load config
  const config = loadConfig();

  if (!config.services) {
    console.error(`${colors.red}Error: No services defined in asd.config.yaml${colors.reset}`);
    process.exit(1);
  }

  // Determine which checks to run
  let checks = [];
  switch (command) {
    case 'build':
      checks = ['build'];
      break;
    case 'lint':
      checks = ['lint'];
      break;
    case 'test':
      checks = ['test'];
      break;
    case 'coverage':
      checks = ['test', 'coverage'];
      break;
    case 'all':
      checks = ['build', 'lint', 'test', 'coverage'];
      break;
    default:
      console.error(`${colors.red}Unknown command: ${command}${colors.reset}`);
      process.exit(1);
  }

  // Determine which services to verify
  const servicesToVerify = [];

  if (serviceKey) {
    if (config.services[serviceKey]) {
      servicesToVerify.push({ key: serviceKey, service: config.services[serviceKey] });
    } else {
      console.error(`${colors.red}Service not found: ${serviceKey}${colors.reset}`);
      console.error(`Available services: ${Object.keys(config.services).join(', ')}`);
      process.exit(1);
    }
  } else {
    for (const [key, service] of Object.entries(config.services)) {
      servicesToVerify.push({ key, service });
    }
  }

  // Run verification
  console.log(`\n${colors.bright}═══════════════════════════════════════════════════════════════${colors.reset}`);
  console.log(`${colors.bright}VERIFICATION${colors.reset}`);
  console.log(`${colors.bright}═══════════════════════════════════════════════════════════════${colors.reset}`);
  console.log(`\nChecks: ${checks.join(', ')}`);
  console.log(`Services: ${servicesToVerify.map(s => s.service.name).join(', ')}`);

  const allResults = [];
  let hasFailure = false;

  for (const { key, service } of servicesToVerify) {
    const results = verifyService(service, key, checks, options);
    allResults.push(results);

    // Check for failures
    for (const check of Object.values(results.checks)) {
      if (check.status === 'fail') {
        hasFailure = true;
      }
    }
  }

  // Output summary
  console.log(`\n${colors.bright}═══════════════════════════════════════════════════════════════${colors.reset}`);
  console.log(`${colors.bright}SUMMARY${colors.reset}`);
  console.log(`${colors.bright}═══════════════════════════════════════════════════════════════${colors.reset}\n`);

  for (const result of allResults) {
    console.log(`${colors.bright}${result.name}:${colors.reset}`);
    for (const [checkName, check] of Object.entries(result.checks)) {
      const symbol = check.status === 'pass' ? symbols.pass : symbols.fail;
      let extra = '';
      if (checkName === 'test' && check.stats) {
        extra = ` (${check.stats.passed}/${check.stats.total})`;
      }
      if (checkName === 'coverage' && check.value !== undefined) {
        extra = ` ${check.value.toFixed(1)}%`;
      }
      console.log(`  ${checkName}: ${symbol}${extra}`);
    }
    console.log('');
  }

  console.log(`Overall: ${hasFailure ? symbols.fail + ' FAILED' : symbols.pass + ' PASSED'}\n`);

  // JSON output
  if (options.json) {
    console.log(JSON.stringify({ results: allResults, passed: !hasFailure }, null, 2));
  }

  process.exit(hasFailure ? 1 : 0);
}

main();
