#!/bin/sh
# Nightly backup of the Smartfees database and media.
# Install on the VPS with cron, for example:
#   15 2 * * * /opt/smartfees-website/deploy/backup.sh >> /var/log/smartfees-backup.log 2>&1
# Then copy BACKUP_DIR off-site (Contabo Object Storage or Cloudflare R2), e.g. with rclone.
set -eu

BACKUP_DIR=${BACKUP_DIR:-/opt/backups/smartfees}
KEEP_DAYS=${KEEP_DAYS:-14}
STAMP=$(date +%Y%m%d-%H%M)

mkdir -p "$BACKUP_DIR"
docker exec smartfees-db pg_dump -U smartfees -d smartfees -Fc > "$BACKUP_DIR/db-$STAMP.dump"
docker run --rm -v smartfees-website_smartfees_media:/media:ro -v "$BACKUP_DIR":/out alpine \
  tar czf "/out/media-$STAMP.tar.gz" -C /media .

find "$BACKUP_DIR" -type f -mtime +"$KEEP_DAYS" -delete
echo "Backup $STAMP done"
