#!/usr/bin/env bash
set -euo pipefail

# Top-level greeting helper
greet() {
  local name="${1:-world}"
  if [ -z "$name" ]; then
    echo "missing name"; return 1
  fi
  printf 'Hello, %s!\n' "$name"
}

# Branching and loop constructs for formatter testing
main() {
  local items=("alpha" "beta" "gamma")
  for item in "${items[@]}"; do
    case "$item" in
      alpha) echo "first: $item" ;;
      beta | gamma) echo "other: $item" ;;
    esac
  done

  # Inline command substitution and guard
  local count
  count=$(printf '%s\n' "${items[@]}" | wc -l | tr -d ' ')
  [ "$count" -gt 0 ] && greet "$1"
}

main "${1:-}"
