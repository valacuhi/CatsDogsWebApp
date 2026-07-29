#!/usr/bin/env bash
set -e

VPS_USER="debian"
VPS_HOST="15.204.82.82"
REMOTE_TMP="/tmp/catdogs_update"
REMOTE_DEST="/var/www/catdogs"

echo "🚀 Syncing updated CatDogs codebase to VPS (${VPS_HOST})..."

rsync -avz --delete \
    --exclude='venv' \
    --exclude='__pycache__' \
    --exclude='.git' \
    --exclude='temp_repo' \
    ./ ${VPS_USER}@${VPS_HOST}:${REMOTE_TMP}/

echo "⚙️ Applying updates, installing dependencies & restarting catdogs.service on VPS..."

ssh ${VPS_USER}@${VPS_HOST} << 'EOF'
    sudo mkdir -p /var/www/catdogs
    sudo cp -r /tmp/catdogs_update/* /var/www/catdogs/
    sudo rm -rf /tmp/catdogs_update

    # Set up virtualenv if not present
    if [ ! -d "/var/www/catdogs/venv" ]; then
        sudo python3 -m venv /var/www/catdogs/venv
    fi

    # Upgrade pip & install requirements
    sudo /var/www/catdogs/venv/bin/pip install --upgrade pip
    sudo /var/www/catdogs/venv/bin/pip install -r /var/www/catdogs/requirements.txt

    # Copy audio assets if present in temp_repo on VPS
    if [ -d "/var/www/catdogs/temp_repo/Audio" ]; then
        sudo mkdir -p /var/www/catdogs/static/audio
        sudo cp -n /var/www/catdogs/temp_repo/Audio/* /var/www/catdogs/static/audio/ 2>/dev/null || true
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

echo "🎉 Deployment complete! Updated App live at http://${VPS_HOST}:8004"
