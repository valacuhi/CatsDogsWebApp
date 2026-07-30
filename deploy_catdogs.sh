#!/usr/bin/env bash
# CatDogs Full Deployment Script (v1.0.6)
# Use this for first-time setup or after dependency/environment changes.
# For routine code updates use: bash update_catdogs.sh
set -e

VPS_USER="debian"
VPS_HOST="15.204.82.82"
REMOTE_TMP="/tmp/catdogs_update"
REMOTE_DEST="/var/www/catdogs"

# Load local .env to pass API key to VPS
if [ -f ".env" ]; then
    export $(grep -v '^#' .env | xargs)
fi

echo "🎵 Syncing audio assets to VPS..."
if [ -d "temp_repo/Audio" ]; then
    # Ensure the audio directory exists on VPS with correct ownership before rsync
    ssh ${VPS_USER}@${VPS_HOST} "sudo mkdir -p ${REMOTE_DEST}/static/audio && sudo chown -R debian:debian ${REMOTE_DEST}/static/audio"
    rsync -avz \
        temp_repo/Audio/ ${VPS_USER}@${VPS_HOST}:${REMOTE_DEST}/static/audio/
    # Restore www-data ownership on audio dir after sync
    ssh ${VPS_USER}@${VPS_HOST} "sudo chown -R www-data:www-data ${REMOTE_DEST}/static/audio"
    echo "✅ Audio assets synced to /var/www/catdogs/static/audio/"
else
    echo "⚠️  temp_repo/Audio not found locally — audio assets NOT synced."
fi

echo "🚀 Syncing CatDogs codebase to VPS (${VPS_HOST})..."
rsync -avz --delete \
    --exclude='venv' \
    --exclude='__pycache__' \
    --exclude='.git' \
    --exclude='temp_repo' \
    --exclude='.env' \
    --exclude='static/audio' \
    --exclude='*.db' \
    ./ ${VPS_USER}@${VPS_HOST}:${REMOTE_TMP}/

echo "⚙️ Applying updates, installing dependencies & restarting catdogs.service on VPS..."

ssh ${VPS_USER}@${VPS_HOST} << EOF
    sudo mkdir -p /var/www/catdogs/static/audio
    sudo cp -r /tmp/catdogs_update/* /var/www/catdogs/
    sudo rm -rf /tmp/catdogs_update

    # Set up virtualenv if not present
    if [ ! -d "/var/www/catdogs/venv" ]; then
        sudo python3 -m venv /var/www/catdogs/venv
    fi

    # Upgrade pip & install requirements
    sudo /var/www/catdogs/venv/bin/pip install --upgrade pip
    sudo /var/www/catdogs/venv/bin/pip install -r /var/www/catdogs/requirements.txt

    # Create .env on VPS only if it does not already exist
    if [ ! -f "/var/www/catdogs/.env" ]; then
        echo "OPENROUTER_API_KEY=${OPENROUTER_API_KEY}" | sudo tee /var/www/catdogs/.env > /dev/null
        sudo chmod 600 /var/www/catdogs/.env
        sudo chown www-data:www-data /var/www/catdogs/.env
        echo "✅ .env created on VPS"
    else
        echo "ℹ️  .env already exists on VPS — not overwritten"
    fi

    # Set permissions
    sudo chown -R www-data:www-data /var/www/catdogs

    # Restart service
    sudo systemctl daemon-reload
    sudo systemctl enable catdogs.service
    sudo systemctl restart catdogs.service

    # Check status
    if sudo systemctl is-active --quiet catdogs.service; then
        echo "✅ catdogs.service updated and active on port 8004!"
    else
        echo "⚠️ Warning: catdogs.service failed to restart. Check journalctl -u catdogs.service"
    fi
EOF

echo "🎉 Deployment complete! App live at http://${VPS_HOST}:8004"
