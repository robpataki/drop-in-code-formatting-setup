#!/usr/bin/env bats
bats_require_minimum_version 1.5.0

setup() {
  TEST_ROOT="$(mktemp -d)"
  export HOME="$TEST_ROOT/home"
  export XDG_CONFIG_HOME="$TEST_ROOT/xdg"
  export GIT_CONFIG_GLOBAL="$TEST_ROOT/gitconfig"
  export GIT_CONFIG_NOSYSTEM=1
  mkdir -p "$HOME" "$TEST_ROOT/repo" "$TEST_ROOT/plain"
  git -C "$TEST_ROOT/repo" init -q
  SCRIPT_PATH="$BATS_TEST_DIRNAME/git-autocrlf.sh"
}

teardown() {
  rm -rf "$TEST_ROOT"
}

@test "fails outside a Git repository" {
  run ! bash -c "cd '$TEST_ROOT/plain' && '$SCRIPT_PATH'"
  [[ "$output" == *"not inside a Git repository"* ]]
}

@test "sets local core.autocrlf to false when unset" {
  run bash -c "cd '$TEST_ROOT/repo' && '$SCRIPT_PATH'"
  [ "$status" -eq 0 ]
  [[ "$output" == *"Set local core.autocrlf to false."* ]]
  [ "$(git -C "$TEST_ROOT/repo" config --local --get core.autocrlf)" = "false" ]
}

@test "skips update when local core.autocrlf is already false" {
  git -C "$TEST_ROOT/repo" config --local core.autocrlf false

  run bash -c "cd '$TEST_ROOT/repo' && '$SCRIPT_PATH'"
  [ "$status" -eq 0 ]
  [[ "$output" == *"Already set"* ]]
}

@test "overwrites local core.autocrlf when set to true" {
  git -C "$TEST_ROOT/repo" config --local core.autocrlf true

  run bash -c "cd '$TEST_ROOT/repo' && '$SCRIPT_PATH'"
  [ "$status" -eq 0 ]
  [[ "$output" == *"Set local core.autocrlf to false."* ]]
  [ "$(git -C "$TEST_ROOT/repo" config --local --get core.autocrlf)" = "false" ]
}

@test "does not skip when only global core.autocrlf is false" {
  git config --global core.autocrlf false

  run bash -c "cd '$TEST_ROOT/repo' && '$SCRIPT_PATH'"
  [ "$status" -eq 0 ]
  [[ "$output" == *"Set local core.autocrlf to false."* ]]
  [ "$(git -C "$TEST_ROOT/repo" config --local --get core.autocrlf)" = "false" ]
}

@test "works when invoked from a subdirectory inside the repo" {
  mkdir -p "$TEST_ROOT/repo/packages/app"

  run bash -c "cd '$TEST_ROOT/repo/packages/app' && '$SCRIPT_PATH'"
  [ "$status" -eq 0 ]
  [ "$(git -C "$TEST_ROOT/repo" config --local --get core.autocrlf)" = "false" ]
}

@test "fails cleanly when git is not in PATH" {
  run ! env PATH="/nonexistent" bash -c "cd '$TEST_ROOT/repo' && '$SCRIPT_PATH'"
}
