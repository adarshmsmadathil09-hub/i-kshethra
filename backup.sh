#!/bin/sh
# Mac or Linux: run with  sh backup.sh  (keeps the newest 10 backups)
set -e
cd "$(dirname "$0")/.."
mkdir -p website-backups
f="website-backups/website-$(date +%Y-%m-%d_%H-%M-%S).zip"
zip -qr "$f" "upload"
ls -1r website-backups/website-*.zip | tail -n +11 | while read -r old; do rm -- "$old"; done
echo "Backup saved: $f"
