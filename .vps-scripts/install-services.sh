#!/bin/bash
set -euo pipefail

PROJECT="/opt/skoreflow"
SRC_DIR="$PROJECT/.vps-scripts/system-services"
DST_DIR="/etc/systemd/system"

echo "==> Installing systemd units..."
install -o root -g root -m 0644 "$SRC_DIR/skoreflow-backend.service" "$DST_DIR/skoreflow-backend.service"
install -o root -g root -m 0644 "$SRC_DIR/skoreflow-thumbnail.service" "$DST_DIR/skoreflow-thumbnail.service"

echo "==> Reloading systemd daemon..."
systemctl daemon-reload

echo "==> Restarting services..."
systemctl restart skoreflow-thumbnail
systemctl restart skoreflow-backend
systemctl reload nginx

echo "==> Status check..."
systemctl is-active skoreflow-thumbnail skoreflow-backend
