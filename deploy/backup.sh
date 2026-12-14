#!/bin/sh
# Nightly backup of the Smartfees database and media.
# Install on the VPS with cron, for example:
#   15 2 * * * APP_DIR=$HOME/apps/smartfees $HOME/apps/smartfees/deploy/backup.sh >> $HOME/backups/smartfees.log 2>&1
# Then copy BACKUP_DIR off-site (Contabo Object Storage or Cloudflare R2), e.g. with rclone.
set -eu

# Run from the app folder (e.g. ~/apps/smartfees). Uses that folder's compose project.
APP_DIR=${APP_DIR:-$(pwd)}
cd "$APP_DIR"
PROJECT=$(basename "$APP_DIR")
BACKUP_DIR=${BACKUP_DIR:-$HOME/backups/$PROJECT}
KEEP_DAYS=${KEEP_DAYS:-14}
STAMP=$(date +%Y%m%d-%H%M)

mkdir -p "$BACKUP_DIR"
docker compose exec -T db pg_dump -U smartfees -d smartfees -Fc > "$BACKUP_DIR/db-$STAMP.dump"
docker run --rm -v "${PROJECT}_smartfees_media":/media:ro -v "$BACKUP_DIR":/out alpine \
  tar czf "/out/media-$STAMP.tar.gz" -C /media .

find "$BACKUP_DIR" -type f -mtime +"$KEEP_DAYS" -delete
echo "Backup $STAMP done"
