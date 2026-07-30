# VPS Multi-App Organization & Deployment Guide

**Target Server:** Debian 12 (Bookworm) @ `debian@15.204.82.82`  
**Architecture:** Single VPS hosting multiple 24/7 web applications with an Nginx landing gateway, systemd process management, UFW firewall, and Fail2ban security.

---

## 1. Directory Structure on VPS

All web applications and landing dashboard files reside under `/var/www/`:

```text
/var/www/
├── landing/              # Port 80 Gateway Landing Dashboard (HTML/CSS)
│   └── index.html
├── dibo/                 # Port 8001 (DiBo Multi-Agent Platform)
│   ├── app/
│   ├── venv/
│   └── dibo_history.db
├── protto/               # Port 8002 (Protto Discussion Board - In Dev)
├── nclsolver/            # Port 8003 (nclsolver Engine - In Dev)
└── catdogs/              # Port 8004 (CatDogs Classifier - Example App)
```

### 1.8004 Current (2026-07-30 08:36 PDT) structure of /var/www/catdogs

debian@vps-df382277:/var/www/catdogs$ tree -d -L 4
.
├── __pycache__
├── agents
│   └── __pycache__
├── app
│   └── __pycache__
├── static
│   ├── css
│   └── js
└── venv
    ├── bin
    ├── include
    │   └── python3.11
    ├── lib
    │   └── python3.11
    │       └── site-packages
    └── lib64 -> lib

17 directories

debian@vps-df382277:/var/www/catdogs$ ls -la
total 44
drwxr-xr-x 7 www-data www-data 4096 Jul 30 15:21 .
drwxr-xr-x 6 root     root     4096 Jul 29 20:45 ..
-rw-r--r-- 1 www-data www-data 1592 Jul 30 15:23 README.md
drwxr-xr-x 2 www-data www-data 4096 Jul 30 15:23 __pycache__
drwxr-xr-x 3 www-data www-data 4096 Jul 29 20:45 agents
drwxr-xr-x 3 www-data www-data 4096 Jul 29 20:45 app
-rw-r--r-- 1 www-data www-data 5242 Jul 30 15:23 game_logic.py
-rw-r--r-- 1 www-data www-data  101 Jul 30 15:23 requirements.txt
drwxr-xr-x 4 www-data www-data 4096 Jul 29 20:45 static
drwxr-xr-x 5 www-data www-data 4096 Jul 29 20:45 venv

---

## 2. Port & Service Mapping

| Port | Application | Directory | Service Name | Status |
| :--- | :--- | :--- | :--- | :--- |
| **80** | Nginx Gateway Hub | `/var/www/landing` | `nginx.service` | **Active 24/7** |
| **8000** | *(Reserved)* | - | - | Empty |
| **8001** | **DiBo** | `/var/www/dibo` | `dibo.service` | **Active 24/7** |
| **8002** | **Protto** | `/var/www/protto` | `protto.service` | Planned / In Dev |
| **8003** | **nclsolver** | `/var/www/nclsolver` | `nclsolver.service` | Planned / In Dev |
| **8004** | **CatDogs** | `/var/www/catdogs` | `catdogs.service` | Example / Next App |

---

## 3. Nginx Gateway Configuration

Nginx listens on **Port 80** to serve the central landing dashboard (`/var/www/landing/index.html`).

**Configuration File (`/etc/nginx/sites-available/vps-hub.conf`):**
```nginx
server {
    listen 80 default_server;
    listen [::]:80 default_server;
    server_name _;

    root /var/www/landing;
    index index.html;

    location / {
        try_files $uri $uri/ =404;
    }
}
```

*Enabled via symlink:* `/etc/nginx/sites-enabled/vps-hub.conf -> /etc/nginx/sites-available/vps-hub.conf`.

---

## 4. Step-by-Step Guide: Adding a New Web App ("CatDogs" Example)

This section demonstrates how to add a new web application named **CatDogs** running on port **8004**.

### Step 4.1: Initial Directory Setup on VPS
On the VPS, create the destination directory and Python virtual environment:

```bash
ssh debian@15.204.82.82 << 'EOF'
sudo mkdir -p /var/www/catdogs
sudo chown -R debian:debian /var/www/catdogs
cd /var/www/catdogs
python3 -m venv venv
EOF
```

---

### Step 4.2: Create Deployment Script (`deploy_catdogs.sh`)
In your local CatDogs project folder, create `deploy_catdogs.sh`:

```bash
#!/usr/bin/env bash
set -e

VPS_USER="debian"
VPS_HOST="15.204.82.82"
REMOTE_TMP="/tmp/catdogs_update"
REMOTE_DEST="/var/www/catdogs"

echo "🚀 Syncing CatDogs to VPS..."
rsync -avz --delete \
    --exclude='venv' \
    --exclude='__pycache__' \
    --exclude='.git' \
    --exclude='*.db' \
    ./ ${VPS_USER}@${VPS_HOST}:${REMOTE_TMP}/

echo "⚙️ Applying updates & restarting service..."
ssh ${VPS_USER}@${VPS_HOST} << 'EOF'
    sudo cp -r /tmp/catdogs_update/* /var/www/catdogs/
    sudo rm -rf /tmp/catdogs_update
    sudo chown -R www-data:www-data /var/www/catdogs
    sudo systemctl restart catdogs.service
    sudo systemctl is-active --quiet catdogs.service && echo "✅ catdogs.service is active!"
EOF
```

---

### Step 4.3: Create Systemd Service File on VPS
On the VPS, create `/etc/systemd/system/catdogs.service`:

```ini
[Unit]
Description=CatDogs Image Classifier Web App
After=network.target

[Service]
User=www-data
WorkingDirectory=/var/www/catdogs
ExecStart=/var/www/catdogs/venv/bin/uvicorn app.main:app --host 0.0.0.0 --port 8004
Restart=always
RestartSec=5

[Install]
WantedBy=multi-user.target
```

Enable and start the service:
```bash
sudo systemctl daemon-reload
sudo systemctl enable --now catdogs.service
```

---

### Step 4.4: Firewall Configuration
Ensure UFW allows traffic on port 8004 (if not already opened):

```bash
sudo ufw allow 8004/tcp
```

---

### Step 4.5: Activate the Card in Landing Dashboard
Update `/var/www/landing/index.html` on the VPS to change the CatDogs badge to **Active** and link to `http://15.204.82.82:8004`:

```html
<!-- CatDogs Card -->
<div class="card">
    <div>
        <div class="card-header">
            <span class="card-title">CatDogs</span>
            <span class="badge badge-live">Active 24/7</span>
        </div>
        <p class="card-desc">Interactive web application for image classification and testing ML visual predictions.</p>
    </div>
    <div class="card-links">
        <a href="http://15.204.82.82:8004" class="btn btn-primary">Open App (:8004)</a>
    </div>
</div>
```

---

## 5. Security & Maintenance Reference

### Firewall (UFW) Status
```bash
sudo ufw status
```
*Allowed ports:* 22 (SSH), 80 (HTTP), 443 (HTTPS), 8001:8004 (App Ports).

### Fail2ban Monitoring
Fail2ban automatically bans malicious IPs targeting SSH or scanning Nginx:
```bash
# Check running jails
sudo fail2ban-client status

# Check banned IPs for SSH
sudo fail2ban-client status sshd

# Unban an IP if needed
sudo fail2ban-client unban <IP_ADDRESS>
```

### Checking Application Logs
```bash
# DiBo logs
sudo journalctl -u dibo.service -n 50 -f

# CatDogs logs
sudo journalctl -u catdogs.service -n 50 -f
```

---

## 6. CatDogs Deployment Notes (v1.0.6)

### Rsync Excludes (both scripts)
The following are always excluded from rsync to protect live server state:

| Excluded | Reason |
|---|---|
| `venv/` | Built on VPS with correct Python version |
| `__pycache__/` | Platform-specific bytecode |
| `.git/` | Version control |
| `temp_repo/` | Upstream clone; audio deployed separately |
| `.env` | Contains API keys — managed on VPS directly |
| `static/audio/` | Deployed once by `deploy_catdogs.sh`; preserved by `update_catdogs.sh` |
| `*.db` | Live database files |

### Managing `.env` on VPS
The VPS `.env` is **created automatically** by `deploy_catdogs.sh` (first run only):
```bash
# If you need to update the API key manually:
ssh debian@15.204.82.82
sudo nano /var/www/catdogs/.env
sudo systemctl restart catdogs.service
```

### Deploying Audio Assets
Audio MP3s are stored in `temp_repo/Audio/` locally and synced to `/var/www/catdogs/static/audio/` by the full deploy script:
```bash
bash deploy_catdogs.sh
```
Quick updates (`update_catdogs.sh`) do **not** touch audio assets.

