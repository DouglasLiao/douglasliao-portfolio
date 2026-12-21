# syntax=docker/dockerfile:1.7
#
# Stages (see compose.yaml and the Makefile, which are the supported entry points):
#   deps     installed dependencies; base for tooling (lint, typecheck, unit tests)
#   dev      Vite dev server
#   build    production build: dist/ with prerendered pages
#   e2e      Playwright suite against the production build
#   runtime  unprivileged nginx serving dist/ the way Vercel does

ARG NODE_VERSION=24
ARG PLAYWRIGHT_VERSION=1.66.1

FROM node:${NODE_VERSION}-bookworm-slim AS deps
WORKDIR /app
ENV CI=true \
    npm_config_fund=false \
    npm_config_audit=false
COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm npm ci

FROM deps AS dev
EXPOSE 5173
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0", "--port", "5173"]

FROM deps AS build
COPY . .
ARG VITE_SITE_URL=""
ENV VITE_SITE_URL=${VITE_SITE_URL}
RUN npm run build

# Browsers and system libraries come with the official image, pinned to @playwright/test.
FROM mcr.microsoft.com/playwright:v${PLAYWRIGHT_VERSION}-noble AS e2e
WORKDIR /app
ENV CI=true
COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm npm ci
COPY . .
COPY --from=build /app/dist ./dist
CMD ["npx", "playwright", "test"]

FROM nginxinc/nginx-unprivileged:1.29-alpine AS runtime
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1:8080/pt || exit 1
