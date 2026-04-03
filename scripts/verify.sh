#!/bin/bash

#
# Agentic SDLC Verification Runner (Bash Wrapper)
#
# This script wraps verify.js for Unix systems.
# For full functionality, use verify.js directly with Node.js.
#
# Usage:
#   ./verify.sh <command> [service-key] [options]
#
# Commands:
#   build [service]    Run build for service(s)
#   lint [service]     Run lint for service(s)
#   test [service]     Run tests for service(s)
#   coverage [service] Check coverage for service(s)
#   all [service]      Run all checks for service(s)
#

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# Check if Node.js is available
if ! command -v node &> /dev/null; then
    echo "Error: Node.js is required but not installed."
    echo "Please install Node.js 18+ and try again."
    exit 1
fi

# Run the Node.js script
node "$SCRIPT_DIR/verify.js" "$@"
