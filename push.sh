#!/bin/bash
# Fix git lock files and push. Run from repo root: ./push.sh
set -e
cd "$(dirname "$0")"
rm -f .git/HEAD.lock .git/refs/heads/main.lock
echo "Pulling from origin (rebase)..."
git pull --rebase origin main
echo "Pushing to origin..."
git push origin main
echo "Done."
