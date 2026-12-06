#!/usr/bin/env bash
set -euo pipefail

repository=$(cd "$(dirname "$0")/.." && pwd)
directory=$(mktemp -d "$repository/.github/retention.XXXXXX")
trap 'rm -rf "$directory"' EXIT
export GITHUB_REPOSITORY=example/site
export RETENTION_FIXTURE="$directory"

# Keep the real jq filters, tar extraction and rsync merge. Replace only GitHub requests.
function gh() {
  if [ "$1" = api ]; then
    case "$3" in
      */workflows/ci.yml/runs\?*)
        if [ "$RETENTION_SCENARIO" = empty ]; then
          echo '{"workflow_runs":[]}'
        elif [ "$RETENTION_SCENARIO" = undeployed ]; then
          echo '{"workflow_runs":[{"id":303}]}'
        else
          echo '{"workflow_runs":[{"id":303},{"id":302},{"id":301}]}'
        fi
        ;;
      */runs/303/jobs)
        echo '{"jobs":[{"id":1,"name":"deploy","conclusion":"failure"}]}'
        ;;
      */runs/302/jobs)
        echo '{"jobs":[{"id":2,"name":"deploy","conclusion":"success"},{"id":3,"name":"renders","conclusion":"failure"}]}'
        ;;
      *) return 1 ;;
    esac | jq -r "$5"
  else
    test "$*" = 'run download 302 --name github-pages --dir previous-pages' || return 1
    if [ "$RETENTION_SCENARIO" = missing ]; then
      return 1
    fi
    mkdir -p previous-pages
    cp "$RETENTION_FIXTURE/artifact.tar" previous-pages/
  fi
}
export -f gh

mkdir -p "$directory/old/assets/nested" "$directory/build/dist/assets"
echo old > "$directory/old/assets/old.js"
echo old > "$directory/old/assets/shared.js"
echo nested > "$directory/old/assets/nested/old.css"
echo obsolete > "$directory/old/index.html"
tar -cf "$directory/artifact.tar" -C "$directory/old" .
cd "$directory/build"
echo new > dist/assets/shared.js
echo current > dist/index.html

export RETENTION_SCENARIO=present
bash "$repository/.github/retain-assets.sh"
cmp dist/assets/old.js "$directory/old/assets/old.js"
cmp dist/assets/nested/old.css "$directory/old/assets/nested/old.css"
test "$(cat dist/assets/shared.js)" = new
test "$(cat dist/index.html)" = current

# A second artifact carries both generations without a separate cache.
tar -cf "$directory/artifact.tar" -C dist .
rm -rf dist previous-pages
mkdir -p dist/assets
echo next > dist/assets/next.js
bash "$repository/.github/retain-assets.sh"
test "$(cat dist/assets/next.js)" = next
test "$(cat dist/assets/shared.js)" = new
cmp dist/assets/old.js "$directory/old/assets/old.js"
test ! -e dist/index.html

for scenario in missing empty undeployed; do
  export RETENTION_SCENARIO="$scenario"
  rm -rf dist previous-pages
  mkdir -p dist/assets
  echo current > dist/assets/current.js
  bash "$repository/.github/retain-assets.sh"
  test "$(find dist/assets -type f | wc -l | tr -d ' ')" = 1
  test "$(cat dist/assets/current.js)" = current
done

echo 'Pages retention checks passed.'
