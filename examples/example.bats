#!/usr/bin/env bats

setup() {
  SCRIPT="$BATS_TEST_DIRNAME/example.sh"
}

# Basic output check
@test "prints greeting for given name" {
  run bash "$SCRIPT" "Alice"
  [ "$status" -eq 0 ]
  [[ "$output" == *"Hello, Alice!"* ]]
}

# Default argument and multi-line assertion
@test "uses default target when no argument is passed" {
  run bash "$SCRIPT"
  [ "$status" -eq 0 ]
  [[ "$output" == *"first: alpha"* ]]
  [[ "$output" == *"Hello, world!"* ]]
}

# Helper-level test with messy spacing to verify formatter preservation
@test "handles empty string passed to greet" {
  run bash -c '
    source "'"$SCRIPT"'"
    greet ""
  '
  [ "$status" -eq 1 ]
  [[ "$output" == *"missing name"* ]]
}
