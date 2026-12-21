BINARY_NAME=sf-backend
GO=go

DLV=dlv
DLV_OPTION= \
    --headless \
    --listen=:2345 \
    --api-version=2 \
    --accept-multiclient \
		--build-flags="-tags dev"
DLV_OUTPUT := --output=./tmp/delve/sf-backend-debug

## According to standard practice in Go, you need to run the package and not ./cmd/server/main.go
MAIN_FILE=./cmd/server

# Versioning via Git
# --tags: Look for tags
# --always: Fallback to commit hash if no tag is found
VERSION=$(shell git describe --tags --match "backend/*" --always)
COMMIT=$(shell git rev-parse --short HEAD)
BUILD_DATE=$(shell date -u +%Y-%m-%dT%H:%M:%SZ)
LDFLAGS=-ldflags="-X main.Version=$(VERSION) -X main.Commit=$(COMMIT) -X main.BuildDate=$(BUILD_DATE)"

# Makefile Rules
.PHONY: all version debug air air-dev run run-autotest build build-dev cleandb-storage tidy clean-build reset debug-test debug-dev doc seed-1000-composers seed-ovh help

## all: Clean, organize modules, and compile
all: tidy build

## version: Display the version detected by the Makefile (useful for debugging)
version:
	@echo "Detected Version: $(VERSION)"

debug:
	@echo "==> DEBUG main.go (Version: $(VERSION))...."
	EXPOSE_REGISTRATION_TOKEN=true \
	$(DLV) debug $(LDFLAGS) $(MAIN_FILE) $(DLV_OPTION) $(DLV_OUTPUT)

air:
	@echo "==> Running Hot Reload (air) main.go (Version: $(VERSION))..."
	BUILD_TAGS="" air

# '-tags dev' will include all go packages files starting with //go:build dev
air-dev:
	@echo "==> Running Hot Reload (air) main.go (Version: $(VERSION))..."
	EXPOSE_REGISTRATION_TOKEN=true \
	BUILD_TAGS="-tags dev" air

run:
	@echo "==> Running main.go (Version: $(VERSION))..."
	$(GO) run $(LDFLAGS) $(MAIN_FILE)

## build: Compile the project with version injection
build:
	@echo "==> Compiling binary (Version: $(VERSION))..."
	CGO_ENABLED=0 $(GO) build $(LDFLAGS) -o build/$(BINARY_NAME) $(MAIN_FILE)

build-dev:
	@echo "==> Compiling binary (Version: $(VERSION))..."
	CGO_ENABLED=0 $(GO) build -tags dev $(LDFLAGS) -o build/$(BINARY_NAME) $(MAIN_FILE)

run-autotest:
	@echo "==> Running TEST - (TEST = TRUE Send Registration Token) (SMTP = FALSE) environment (Version: $(VERSION))...."
	APP_ENV=development \
	SEED_DATA=true \
	EXPOSE_REGISTRATION_TOKEN=true \
	SMTP_ENABLED=false \
	PROTECTION_LEVEL=none \
	BUILD_TAGS="-tags dev" \
	$(GO) run -tags dev $(LDFLAGS) $(MAIN_FILE)
	@echo "==> Running TEST environment (Version: $(VERSION))...."

cleandb-storage:
	@echo "Clean DB and Storage files"
	cd ../testauto/backend/ && bash auto-test.sh --clean

## tidy: Organize and clean the go.mod file
tidy:
	@echo "==> Tidying modules..."
	$(GO) mod tidy

## clean: Remove the local binary
clean-build:
	@echo "==> Removing binary..."
	rm -f build/$(BINARY_NAME)

## reset: Clear module cache and re-download everything
reset:
	@echo "==> Complete module cache cleanup..."
	$(GO) clean -cache -modcache -testcache
	$(GO) mod tidy

seed-1000-composers:
	@test -f storage/database.db || (echo "database.db not found" && exit 1)
	sqlite3 storage/database.db < ../testauto/backend/resources/dev/composers_1000.sql

seed-ovh:
	@test -f ../storage/database.db || (echo "../storage/database.db not found" && exit 1)
	sqlite3 ../storage/database.db < ../testauto/backend/resources/dev/composers_1000.sql

doc:
	@echo "Génération de la documentation des services Go..."
	gomarkdoc ./internal/domain/... ./internal/services/... > ../docs/backend/backend-services.md

## help: Show available commands
help:
	@echo "Available commands:"
	@echo "  make build       							: Compile the project with version injection"
	@echo "  make run         							: Run (Prod) with version injection"
	@echo "  make air         							: Run (Prod) with air allowing hot reload"
	@echo "  make debug     		  					: Debug (Dev) with version injection"
	@echo "  make run-test    							: Run (Test) with version injection"
	@echo "  make cleandb-storage    				: Clean Database and Storage files"
	@echo "  make air-dev     							: Run (Dev) with air in test mode"
	@echo "  make air-test    							: Run (Test) with air in test mode"
	@echo "  make version     							: Show the version to be injected"
	@echo "  make tidy        							: Clean up dependencies"
	@echo "  make reset       							: Clear cache and reinstall everything"
	@echo "  make clean       							: Remove the binary"
	@echo "  make seed-1000-Composers   	 	: Seed 1000 Composers in the database"
	@echo "  make seed-ovh  								: Seed Composers in the database on production server"
	@echo "  make help        							: Show this help message"
