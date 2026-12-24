#!/bin/bash
set -euo pipefail

export PATH="/usr/local/go/bin:/usr/bin:/bin:$PATH"

PROJECT=/opt/skoreflow

####################################################
# Deployment procedure for production server
####################################################

echo "=============================="
echo "Updating SkoreFlow"
echo "=============================="

cd "$PROJECT"

echo
echo "------------------------------------------"
echo "Updating repository..."
echo "------------------------------------------"
git fetch origin
git reset --hard origin/main
git clean -fd

####################################################
# Thumbnail service
####################################################

echo "--- Building Micro Services (thumbnail) ---"
(
	cd "$PROJECT/microservices/thumbnail"
	if [ ! -d "venv" ]; then
		echo "First installation"
		make reinstall
	else
		echo "Updating dependencies"
		make install
	fi
)

####################################################
# Backend
####################################################

echo "--- Building backend ---"
(
	cd "$PROJECT/backend"
	make build
)

####################################################
# Frontend
####################################################

echo "--- Building frontend ---"
(
	cd "$PROJECT/frontend"
	# npm ci
	npm install
	npm run build
)

####################################################
# Restart services
####################################################

echo "=========================================="
echo "Deployment completed!"
echo "Restart services (from 'ubuntu' user):"
echo "  sudo chmod +x /opt/skoreflow/.vps-scripts/install-services.sh"
echo "  sudo /opt/skoreflow/.vps-scripts/install-services.sh"
echo "=========================================="
echo "Optional seed: (from 'skoreflow' user):"
echo "  sudo su - skoreflow"
echo "  cd $PROJECT/backend && make seed-ovh"
echo "=========================================="
