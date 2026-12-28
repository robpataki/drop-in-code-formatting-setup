#!/usr/bin/env bash
set -euo pipefail

git rev-parse --is-inside-work-tree > /dev/null 2>&1 || {
  echo "Error: not inside a Git repository." >&2
  exit 1
}

if [[ "$(git config --local --get core.autocrlf 2> /dev/null || true)" == "false" ]]; then
  echo "Already set: local core.autocrlf is false."
  exit 0
fi

git config --local core.autocrlf false
echo "Set local core.autocrlf to false."
