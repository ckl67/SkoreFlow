#!/bin/bash

export PATH="/usr/local/go/bin:/usr/bin:/bin:$PATH"

####################################################
# Deployment procedure for production server
####################################################

set -euo pipefail

echo "=============================="
echo "Updating SkoreFlow"
echo "=============================="

PROJECT=/opt/skoreflow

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

echo
echo "------------------------------------------"
echo "Building Micro Services..."
echo "------------------------------------------"

cd microservices/thumbnail

if [ ! -d "venv" ]; then
	echo "First installation"
	make reinstall
else
	echo "Updating dependencies"
	make install
fi

####################################################
# Backend
####################################################

echo
echo "------------------------------------------"
echo "Building backend..."
echo "------------------------------------------"

cd ../../backend

#make build

# Thanks to instance : go:build dev
#  config/constants_dev.go file will only be consider
# thanks to -tags dev
make build-dev

####################################################
# Frontend
####################################################

echo
echo "------------------------------------------"
echo "Building frontend..."
echo "------------------------------------------"

cd ../frontend

npm install

npm run build

echo "=========================================="
echo "Deployment completed !"
echo "=========================================="

####################################################
# Restart services
####################################################

echo "=========================================="
echo "NOW YOU HAVE TO Restart the Services"
echo " Login a 'Ubuntu' user"
echo "=========================================="

echo "sudo systemctl restart skoreflow-thumbnail"
echo "sudo systemctl restart skoreflow-backend"
echo "sudo systemctl reload nginx"

####################################################
# CHECK CONFIGURATION
####################################################

echo "=========================================="
echo " Check you configuration files"
echo "=========================================="
echo " - backend .env file : backend/.env "

echo "=========================================="
echo " YOU CAN SEED THE DATABASE IF NEEDED"
echo "=========================================="
echo " cd backend "
echo " make seed-ovh  "
