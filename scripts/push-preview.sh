#!/bin/bash
# Sends the finished build in `out` to the `hostinger-preview` branch.
# Run after `npm run build`. Hostinger picks it up with hostinger-preview.sh.
set -eu
cd "$(dirname "$0")/.."
[ -f out/index.html ] || { echo "Run npm run build first"; exit 1; }
BRANCH=hostinger-preview
export GIT_INDEX_FILE="$(git rev-parse --absolute-git-dir)/preview-index"
rm -f "$GIT_INDEX_FILE"
git --work-tree=out add -A -f .
# Tells Vercel to leave this branch alone.
blob=$(echo '{ "git": { "deploymentEnabled": false } }' | git hash-object -w --stdin)
git update-index --add --cacheinfo "100644,$blob,vercel.json"
tree=$(git write-tree)
rm -f "$GIT_INDEX_FILE"
parent=$(git ls-remote origin "refs/heads/$BRANCH" | cut -f1)
[ -z "$parent" ] || git fetch -q origin "$BRANCH"
commit=$(git commit-tree "$tree" ${parent:+-p "$parent"} -m "${1:-Preview of $(git rev-parse --short HEAD)}")
git push -q origin "$commit:refs/heads/$BRANCH"
echo "Pushed preview $commit"
