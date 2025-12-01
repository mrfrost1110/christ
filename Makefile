.PHONY: help dev build start stop restart logs clean deploy

# Docker compose command (use "docker compose" for newer Docker versions)
DOCKER_COMPOSE = docker compose

# Default target
help:
	@echo "================================================"
	@echo "  Christ AI Portfolio - Commands"
	@echo "================================================"
	@echo ""
	@echo "Local Development:"
	@echo "  make dev          - Start local dev server"
	@echo "  make build-local  - Build production locally"
	@echo "  make preview      - Preview production build"
	@echo ""
	@echo "Docker Production:"
	@echo "  make build        - Build Docker image"
	@echo "  make start        - Start container"
	@echo "  make stop         - Stop container"
	@echo "  make restart      - Restart container"
	@echo "  make deploy       - Build and start (full deploy)"
	@echo ""
	@echo "Utilities:"
	@echo "  make logs         - View container logs"
	@echo "  make shell        - Access container shell"
	@echo "  make status       - Check container status"
	@echo "  make clean        - Remove container and image"
	@echo ""

# ==========================================
# Local Development
# ==========================================
dev:
	bun run dev

build-local:
	bun run build

preview:
	bun run preview

# ==========================================
# Docker Production
# ==========================================
build:
	$(DOCKER_COMPOSE) build --no-cache

start:
	$(DOCKER_COMPOSE) up -d

stop:
	$(DOCKER_COMPOSE) down

restart:
	$(DOCKER_COMPOSE) restart

deploy: build start
	@echo "Deployment complete!"

# ==========================================
# Utilities
# ==========================================
logs:
	$(DOCKER_COMPOSE) logs -f

shell:
	docker exec -it christ-ai-portfolio sh

status:
	$(DOCKER_COMPOSE) ps

# ==========================================
# Cleanup
# ==========================================
clean:
	$(DOCKER_COMPOSE) down -v --rmi all 2>/dev/null || true
	docker system prune -f
