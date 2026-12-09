#!/bin/bash
# Generates the 12 texts. (Published copy: local temporary paths made generic, and file names lowercase, as in this folder. The DeepSeek texts were then extracted from their event logs.) Each run starts in its own empty folder. Event logs are kept for the isolation check.
X="$(cd "$(dirname "$0")" && pwd)"
for c in p0 p1 p2; do
  for m in gpt-6.2-sol gpt-6.1-sol gpt-6-luna; do
    E=$(mktemp -d "${TMPDIR:-/tmp}/exp-run-XXXX")
    codex exec -m "$m" -s read-only -C "$E" --skip-git-repo-check -o "$X/outputs/$c-$m.md" --json "$(cat "$X/prompts/$c.txt")" < /dev/null > "$X/outputs/$c-$m.events.jsonl" 2> "$X/outputs/$c-$m.err"
    echo "$c $m exit $?"
  done
  E=$(mktemp -d "${TMPDIR:-/tmp}/exp-run-XXXX")
  (cd "$E" && opencode run --format json -m opencode/deepseek-v4.1-flash-free "$(cat "$X/prompts/$c.txt")" < /dev/null > "$X/outputs/$c-deepseek-v4.1-flash.events.jsonl" 2> "$X/outputs/$c-deepseek-v4.1-flash.err")
  echo "$c deepseek exit $?"
done
