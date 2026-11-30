#!/bin/sh
set -eu

SUITE="${1:-all}"

case "$SUITE" in
  all)
    if [ "$#" -gt 0 ]; then
      shift
    fi
    echo "==> Running ALL tests (args: $*)"
    exec npx playwright test "$@"
    ;;
  sanity|regression|web|api|master|e2e|datadriven|smoke)
    shift
    echo "==> Running '$SUITE' tests (args: $*)"
    exec npm run "test:${SUITE}" -- "$@"
    ;;
  *)
    echo "Error: Unknown test suite '$SUITE'" >&2
    echo "Usage: $0 {all|sanity|regression|web|api|master|e2e|datadriven|smoke} [playwright-args...]" >&2
    exit 1
    ;;
esac
