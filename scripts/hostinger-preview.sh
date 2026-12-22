#!/bin/bash
# Runs on Hostinger every few minutes. When the `hostinger-preview` branch has a new
# version of the finished site, copies its files into the preview site's folder.
# It only adds and replaces files there. It never deletes any.
set -eu
REPO=https://github.com/kolkataphototours/VaranasiPhototours.git
BRANCH=hostinger-preview
COPY="$HOME/varanasi-preview"
SITE="$HOME/domains/loving-lightpink-vulture-78.hostingersite.com/public_html"

exec 9> "$HOME/.varanasi-preview.lock"
flock -n 9 || exit 0

[ -d "$SITE" ] || { echo "Preview folder not found"; exit 1; }
[ -d "$COPY/.git" ] || git clone -q --depth 1 --single-branch --branch "$BRANCH" "$REPO" "$COPY"
cd "$COPY"
git fetch -q --depth 1 origin "$BRANCH"
new=$(git rev-parse FETCH_HEAD)
[ "$new" = "$(cat .git/published 2>/dev/null || true)" ] && exit 0

git reset -q --hard FETCH_HEAD
rsync -a --exclude=/.git --exclude=/vercel.json --exclude='*.php' ./ "$SITE/"
echo "$new" > .git/published
echo "$(date '+%F %T') published $new"
