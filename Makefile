# Canonical command interface. Every target runs inside Docker (compose.yaml), locally and in CI.
# Run `make help` for the list. Requires Docker with Compose v2 and GNU Make.

.DEFAULT_GOAL := help
SHELL := /bin/sh

COMPOSE ?= docker compose
RUN := $(COMPOSE) run --rm tools
# Public origin used for canonical URLs and the sitemap, e.g. make build VITE_SITE_URL=https://example.com
export VITE_SITE_URL ?=
# Host ports, if 5173/8080 are taken: make dev DEV_PORT=5174
export DEV_PORT ?= 5173
export WEB_PORT ?= 8080

.PHONY: help setup dev down lint lint-fix format format-check typecheck test build e2e web check ci clean

help: ## List the available targets
	@awk 'BEGIN {FS = ":.*## "} /^[a-z][a-z0-9-]*:.*## / {printf "  \033[1m%-13s\033[0m %s\n", $$1, $$2}' $(MAKEFILE_LIST)

setup: ## Build the development and tooling images
	$(COMPOSE) --profile tools build tools dev

dev: ## Start the Vite dev server (http://localhost:$DEV_PORT, default 5173)
	$(COMPOSE) up --build dev

down: ## Stop and remove the development containers
	$(COMPOSE) --profile tools --profile web --profile e2e down --remove-orphans

lint: ## ESLint with zero warnings allowed
	$(RUN) npm run lint

lint-fix: ## ESLint with automatic fixes
	$(RUN) npm run lint:fix

format: ## Format every file with Prettier
	$(RUN) npm run format

format-check: ## Fail if a file is not formatted
	$(RUN) npm run format:check

typecheck: ## TypeScript strict type check
	$(RUN) npm run typecheck

test: ## Unit and integration tests (Vitest)
	$(RUN) npm run test

build: ## Production build into ./dist (client, SSR, prerender)
	$(RUN) npm run build

e2e: ## Playwright (desktop + mobile, incl. axe audit) against a fresh production build
	$(COMPOSE) --profile e2e build e2e
	$(COMPOSE) --profile e2e run --rm e2e

web: ## Serve the production image (http://localhost:$WEB_PORT, default 8080)
	$(COMPOSE) --profile web up --build web

check: lint typecheck format-check test ## Fast checks before a commit

ci: check build e2e ## Everything CI runs

clean: ## Remove build output, reports and the project images
	rm -rf dist dist-ssr playwright-report test-results coverage
	$(COMPOSE) --profile tools --profile web --profile e2e down --rmi local --volumes --remove-orphans
