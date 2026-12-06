#!/usr/bin/env bash
set -euo pipefail

previous_runs=$(gh api --paginate "repos/$GITHUB_REPOSITORY/actions/workflows/ci.yml/runs?branch=main&event=push&per_page=100" --jq '.workflow_runs[].id')
for previous_run in $previous_runs; do
  deployed=$(gh api --paginate "repos/$GITHUB_REPOSITORY/actions/runs/$previous_run/jobs" --jq '.jobs[] | select(.name == "deploy" and .conclusion == "success") | .id')
  if [ -n "$deployed" ]; then
    if gh run download "$previous_run" --name github-pages --dir previous-pages; then
      mkdir -p previous-pages/site
      tar -xf previous-pages/artifact.tar -C previous-pages/site ./assets
      rsync -a --ignore-existing previous-pages/site/assets/ dist/assets/
    else
      echo "::notice::Previous Pages artifact is unavailable. No old assets retained."
    fi
    break
  fi
done
