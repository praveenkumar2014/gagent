# syntax=docker/dockerfile:1
# Production image for the GUIDESOFT editorial landing page.
# Build context must be the repository root (the app lives in ./extracted).

FROM node:22-alpine AS build
WORKDIR /app

# Install exactly the locked dependency tree, then build.
COPY extracted/package.json extracted/package-lock.json ./
RUN npm ci --no-audit --no-fund

COPY extracted/ ./
RUN npm run build

FROM nginx:1.29-alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1/healthz || exit 1
