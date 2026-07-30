#!/usr/bin/env bash
# CatDogs Quick Update Script (v1.0.6)
# Use this for routine code/UI/content updates.
# Does NOT re-run pip install, does NOT touch .env or audio assets on VPS.

set -e

VPS_USER="debian"
VPS_HOST="15.204.82.82"
REMOTE_TMP="/tmp/catdogs_update"
REMOTE_DEST="/var/www/catdogs"

echo "⚡ Fast-syncing CatDogs update to VPS (${VPS_HOST})..."

rsync -avz --delete \
    --exclude='venv' \
    --exclude='__pycache__' \
    --exclude='.git' \
    --exclude='temp_repo' \
    --exclude='.env' \
    --exclude='static/audio' \
    --exclude='*.db' \
    --exclude='deploy_catdogs.sh' \
    --exclude='update_catdogs.sh' \
    --exclude='test_*' \
    ./ ${VPS_USER}@${VPS_HOST}:${REMOTE_TMP}/

echo "🔄 Applying code update & restarting catdogs.service..."

ssh ${VPS_USER}@${VPS_HOST} << 'EOF'
    sudo cp -r /tmp/catdogs_update/* /var/www/catdogs/
    sudo rm -rf /tmp/catdogs_update
    sudo chown -R www-data:www-data /var/www/catdogs
    sudo systemctl restart catdogs.service

    if sudo systemctl is-active --quiet catdogs.service; then
        echo "✅ catdogs.service successfully restarted and active!"
    else
        echo "⚠️ Error: catdogs.service failed to restart. Run: sudo journalctl -u catdogs.service -n 30"
    fi
EOF

echo "✨ Update complete! Live at http://${VPS_HOST}:8004"
