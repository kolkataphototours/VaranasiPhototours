#!/bin/bash
# Runs on Hostinger every 2 minutes. Copies each finished version of the site from GitHub into its folder:
#   the `hostinger-preview` branch goes to the preview site, for checking changes,
#   the `hostinger-live` branch goes to www.varanasiphototours.com.
# It only adds and replaces files there. It never deletes any.
set -eu
REPO=https://github.com/kolkataphototours/VaranasiPhototours.git

exec 9> "$HOME/.varanasi-preview.lock"
flock -n 9 || exit 0

publish() {
  local branch=$1 copy=$2 site=$3 new
  [ -d "$site" ] || { echo "$site not found"; return 0; }
  new=$(git ls-remote "$REPO" "refs/heads/$branch" | cut -f1)
  [ -n "$new" ] || return 0
  [ "$new" = "$(cat "$copy/.git/published" 2>/dev/null || true)" ] && return 0
  [ -d "$copy/.git" ] || git clone -q --depth 1 --single-branch --branch "$branch" "$REPO" "$copy"
  git -C "$copy" fetch -q --depth 1 origin "$branch"
  new=$(git -C "$copy" rev-parse FETCH_HEAD)
  git -C "$copy" reset -q --hard FETCH_HEAD
  rsync -a --exclude=/.git --exclude=/vercel.json --exclude='*.php' "$copy/" "$site/"
  echo "$new" > "$copy/.git/published"
  echo "$(date '+%F %T') published $branch $new"
}

publish hostinger-preview "$HOME/varanasi-preview" "$HOME/domains/loving-lightpink-vulture-78.hostingersite.com/public_html"
publish hostinger-live "$HOME/varanasi-live" "$HOME/domains/varanasiphototours.com/public_html"
