#!/bin/bash
# Puts the version now on the preview site, or the `hostinger-preview` commit given, on www.varanasiphototours.com.
# Hostinger picks it up with hostinger-preview.sh.
set -eu
cd "$(dirname "$0")/.."
git fetch -q origin hostinger-preview
version=$(git rev-parse "${1:-FETCH_HEAD}^{commit}")
git push -q --force origin "$version:refs/heads/hostinger-live"
echo "Sent $version to the live site"
