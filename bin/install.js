#!/usr/bin/env node

/**
 * agentic-sdlc CLI installer
 *
 * Installs phase-based SDLC slash commands into your project or global Claude config.
 *
 * Usage:
 *   npx agentic-sdlc           # Install to ./.claude/ (local)
 *   npx agentic-sdlc --global  # Install to ~/.claude/ (global)
 *   npx agentic-sdlc --init    # Also create starter asd.config.yaml
 */

const fs = require('fs');
const path = require('path');
const os = require('os');

// Phase-based command directories
const COMMAND_DIRS = ['research', 'plan', 'build', 'review', 'ship'];

// Top-level command files (not in a phase directory)
const TOP_LEVEL_COMMANDS = ['auto.md', 'init.md'];

// ANSI colors
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  dim: '\x1b[2m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
  red: '\x1b[31m'
};

function log(msg, color = '') {
  console.log(`${color}${msg}${colors.reset}`);
}

function logSuccess(msg) { log(`  ${msg}`, colors.green); }
function logInfo(msg) { log(`  ${msg}`, colors.cyan); }
function logWarning(msg) { log(`  ${msg}`, colors.yellow); }
function logError(msg) { log(`  ${msg}`, colors.red); }

function parseArgs(args) {
  return {
    global: args.includes('--global') || args.includes('-g'),
    init: args.includes('--init') || args.includes('-i'),
    help: args.includes('--help') || args.includes('-h'),
    force: args.includes('--force') || args.includes('-f')
  };
}

function showHelp() {
  console.log(`
${colors.bright}agentic-sdlc${colors.reset} - Phase-based SDLC commands for Claude Code

${colors.bright}USAGE${colors.reset}
  npx agentic-sdlc [options]

${colors.bright}OPTIONS${colors.reset}
  --local, -l   Install to ./.claude/ (default)
  --global, -g  Install to ~/.claude/
  --init, -i    Create starter asd.config.yaml
  --force, -f   Overwrite config file
  --help, -h    Show this help message

${colors.bright}COMMANDS INSTALLED${colors.reset}

  ${colors.cyan}Research (strategic)${colors.reset}
    /research:codebase    Understand a codebase
    /research:service     Analyze a specific service

  ${colors.cyan}Plan (strategic)${colors.reset}
    /plan:feature         Create implementation plan
    /plan:review          Review a plan for completeness

  ${colors.cyan}Build (engineering)${colors.reset}
    /build:implement      Execute implementation plan
    /build:verify         Run verification suite
    /build:worktree       Create isolated worktree

  ${colors.cyan}Review (engineering)${colors.reset}
    /review:code          Review code against standards

  ${colors.cyan}Ship (engineering)${colors.reset}
    /ship:pr              Create a pull request
    /ship:document        Generate documentation

  ${colors.cyan}Orchestration${colors.reset}
    /auto                 Full autonomous workflow
    /init                 Initialize project from config

${colors.bright}EXAMPLES${colors.reset}
  npx agentic-sdlc              # Install commands locally
  npx agentic-sdlc --init       # Install + create config
  npx agentic-sdlc --global     # Install globally
`);
}

function normalizeLineEndings(content) {
  return content.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
}

function filesAreEqual(file1, file2) {
  if (!fs.existsSync(file1) || !fs.existsSync(file2)) return false;
  const content1 = normalizeLineEndings(fs.readFileSync(file1, 'utf8'));
  const content2 = normalizeLineEndings(fs.readFileSync(file2, 'utf8'));
  return content1 === content2;
}

function copyFilePreservingLineEndings(src, dest) {
  let content = normalizeLineEndings(fs.readFileSync(src, 'utf8'));
  if (fs.existsSync(dest)) {
    const destContent = fs.readFileSync(dest, 'utf8');
    if (destContent.includes('\r\n')) {
      content = content.replace(/\n/g, '\r\n');
    }
  } else if (process.platform === 'win32') {
    content = content.replace(/\n/g, '\r\n');
  }
  fs.writeFileSync(dest, content, 'utf8');
}

function getFileDiff(src, dest) {
  if (!fs.existsSync(src)) return { status: 'missing' };
  if (!fs.existsSync(dest)) return { status: 'add', message: 'new' };

  const content1 = normalizeLineEndings(fs.readFileSync(src, 'utf8'));
  const content2 = normalizeLineEndings(fs.readFileSync(dest, 'utf8'));

  if (content1 === content2) {
    const raw1 = fs.readFileSync(src);
    const raw2 = fs.readFileSync(dest);
    if (!raw1.equals(raw2)) return { status: 'lineendings', message: 'line endings only' };
    return { status: 'identical', message: 'up to date' };
  }

  return { status: 'changed', message: 'changed' };
}

function detectProjectType(dir) {
  const types = [];
  const checks = [
    { file: '*.sln', type: 'dotnet', name: '.NET' },
    { file: '*.csproj', type: 'dotnet', name: '.NET' },
    { file: 'angular.json', type: 'angular', name: 'Angular' },
    { file: 'package.json', type: 'node', name: 'Node.js' },
    { file: 'go.mod', type: 'go', name: 'Go' },
    { file: 'requirements.txt', type: 'python', name: 'Python' },
    { file: 'pyproject.toml', type: 'python', name: 'Python' },
    { file: 'Cargo.toml', type: 'rust', name: 'Rust' }
  ];

  for (const check of checks) {
    try {
      const files = fs.readdirSync(dir);
      const pattern = check.file.replace('*', '');
      const found = files.some(f =>
        check.file.startsWith('*') ? f.endsWith(pattern) : f === check.file
      );
      if (found && !types.some(t => t.type === check.type)) {
        types.push({ type: check.type, name: check.name });
      }
    } catch (e) { /* ignore */ }
  }
  return types;
}

function getPackageRoot() {
  return path.resolve(__dirname, '..');
}

/**
 * Collect all source -> dest file mappings
 */
function collectFileMappings(packageRoot, targetBase) {
  const mappings = [];

  // Phase-based command directories
  for (const dir of COMMAND_DIRS) {
    const srcDir = path.join(packageRoot, 'commands', dir);
    const destDir = path.join(targetBase, 'commands', dir);
    if (fs.existsSync(srcDir)) {
      const files = fs.readdirSync(srcDir).filter(f => f.endsWith('.md'));
      for (const file of files) {
        mappings.push({
          src: path.join(srcDir, file),
          dest: path.join(destDir, file),
          label: `${dir}/${file}`,
          type: 'command'
        });
      }
    }
  }

  // Top-level commands
  for (const file of TOP_LEVEL_COMMANDS) {
    const src = path.join(packageRoot, 'commands', file);
    if (fs.existsSync(src)) {
      mappings.push({
        src,
        dest: path.join(targetBase, 'commands', file),
        label: file,
        type: 'command'
      });
    }
  }

  // Scripts
  const scriptsSource = path.join(packageRoot, 'scripts');
  const scriptsTarget = path.join(targetBase, 'scripts');
  if (fs.existsSync(scriptsSource)) {
    const files = fs.readdirSync(scriptsSource);
    for (const file of files) {
      mappings.push({
        src: path.join(scriptsSource, file),
        dest: path.join(scriptsTarget, file),
        label: `scripts/${file}`,
        type: 'script'
      });
    }
  }

  return mappings;
}

/**
 * Collect .asd template file mappings (installed to project root, not .claude)
 */
function collectTemplateMappings(packageRoot, cwd) {
  const mappings = [];
  const srcDir = path.join(packageRoot, '.asd', 'templates');
  const destDir = path.join(cwd, '.asd', 'templates');

  if (fs.existsSync(srcDir)) {
    const files = fs.readdirSync(srcDir).filter(f => f.endsWith('.md'));
    for (const file of files) {
      mappings.push({
        src: path.join(srcDir, file),
        dest: path.join(destDir, file),
        label: `.asd/templates/${file}`,
        type: 'template'
      });
    }
  }
  return mappings;
}

function install(options) {
  const cwd = process.cwd();
  const packageRoot = getPackageRoot();

  const targetBase = options.global
    ? path.join(os.homedir(), '.claude')
    : path.join(cwd, '.claude');

  log(`\n${colors.bright}agentic-sdlc installer${colors.reset}\n`);
  logInfo(`Installing to: ${targetBase}`);

  // Collect all file mappings
  const mappings = [
    ...collectFileMappings(packageRoot, targetBase),
    ...collectTemplateMappings(packageRoot, cwd)
  ];

  // Ensure all target directories exist
  const dirs = new Set(mappings.map(m => path.dirname(m.dest)));
  for (const dir of dirs) {
    fs.mkdirSync(dir, { recursive: true });
  }

  // Analyze diffs
  const toUpdate = [];
  const toAdd = [];
  let unchanged = 0;

  console.log(`\n${colors.bright}Analyzing files...${colors.reset}\n`);

  for (const mapping of mappings) {
    const diff = getFileDiff(mapping.src, mapping.dest);
    const symbol = diff.status === 'add' ? '+' : diff.status === 'changed' ? '~' : ' ';
    const color = diff.status === 'add' ? colors.green : diff.status === 'changed' ? colors.yellow : colors.dim;

    if (diff.status === 'add') {
      toAdd.push(mapping);
      console.log(`${color}  ${symbol} ${mapping.label} (${diff.message})${colors.reset}`);
    } else if (diff.status === 'changed') {
      toUpdate.push(mapping);
      console.log(`${color}  ${symbol} ${mapping.label} (${diff.message})${colors.reset}`);
    } else {
      unchanged++;
    }
  }

  console.log(`\n  ${colors.green}${toAdd.length} new${colors.reset} | ${colors.yellow}${toUpdate.length} changed${colors.reset} | ${colors.dim}${unchanged} up to date${colors.reset}`);

  // Copy files that need updating
  if (toAdd.length > 0 || toUpdate.length > 0) {
    console.log(`\n${colors.bright}Installing...${colors.reset}`);
    for (const item of [...toAdd, ...toUpdate]) {
      try {
        copyFilePreservingLineEndings(item.src, item.dest);
        logSuccess(item.label);
        if (item.label.endsWith('.sh') && process.platform !== 'win32') {
          fs.chmodSync(item.dest, '755');
        }
      } catch (err) {
        logError(`Failed: ${item.label} - ${err.message}`);
      }
    }
  } else if (!options.init) {
    console.log(`\n${colors.green}All files are up to date!${colors.reset}\n`);
    return;
  }

  // Handle --init flag
  if (options.init) {
    const configDest = path.join(cwd, 'asd.config.yaml');
    const configSource = path.join(packageRoot, 'templates', 'asd.config.example.yaml');

    if (fs.existsSync(configDest) && !options.force) {
      logWarning('asd.config.yaml already exists (use --force to overwrite)');
    } else if (fs.existsSync(configSource)) {
      const projectTypes = detectProjectType(cwd);
      if (projectTypes.length > 0) {
        logInfo(`Detected: ${projectTypes.map(p => p.name).join(', ')}`);
      }
      fs.writeFileSync(configDest, fs.readFileSync(configSource, 'utf8'));
      logSuccess('Created asd.config.yaml');
    } else {
      logWarning('Config template not found');
    }

    // Create .asd directory structure
    const asdDirs = [
      path.join(cwd, '.asd'),
      path.join(cwd, '.asd', 'domains'),
      path.join(cwd, '.asd', 'stack'),
      path.join(cwd, '.asd', 'work')
    ];
    for (const dir of asdDirs) {
      fs.mkdirSync(dir, { recursive: true });
    }
    const gitkeep = path.join(cwd, '.asd', 'work', '.gitkeep');
    if (!fs.existsSync(gitkeep)) {
      fs.writeFileSync(gitkeep, '');
    }
    logSuccess('Created .asd/ directory structure');
  }

  // Next steps
  console.log(`\n${colors.bright}Done!${colors.reset}\n`);
  if (options.init) {
    console.log(`  1. Edit ${colors.cyan}asd.config.yaml${colors.reset} with your project settings`);
    console.log(`  2. Run ${colors.cyan}/init${colors.reset} in Claude Code to generate context`);
  } else {
    console.log(`  1. Run ${colors.cyan}npx agentic-sdlc --init${colors.reset} to create a config`);
    console.log(`  2. Run ${colors.cyan}/init${colors.reset} in Claude Code to initialize`);
  }
  console.log(`  3. Run ${colors.cyan}/research:codebase${colors.reset} to analyze your project\n`);

  if (!options.global) {
    const projectTypes = detectProjectType(cwd);
    if (projectTypes.length > 0) {
      console.log(`${colors.dim}  Detected: ${projectTypes.map(p => p.name).join(', ')}${colors.reset}\n`);
    }
  }
}

// Main
const args = process.argv.slice(2);
const options = parseArgs(args);

if (options.help) {
  showHelp();
  process.exit(0);
}

install(options);
