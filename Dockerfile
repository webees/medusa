# syntax=docker/dockerfile:1

FROM node:22.23.4-bookworm-slim AS admin

WORKDIR /admin

COPY packages/admin/dashboard/package.json ./
RUN npm install --legacy-peer-deps --no-audit --no-fund \
  && npm install --legacy-peer-deps --no-save --no-audit --no-fund \
    tsup@9.0.0 \
    tailwindcss@4.3.5 \
    @tailwindcss/postcss@4.3.5

COPY packages/admin/dashboard/ ./
RUN ./node_modules/.bin/tsup --config tsup.config.cjs

FROM node:22.23.4-bookworm-slim

ARG DTC_STARTER_REF=ffd6514ed368c2fcc452147fd50bd8896b9fc535

ENV PNPM_HOME=/pnpm
ENV PATH=$PNPM_HOME:$PATH
ENV NODE_ENV=production
ENV PORT=9000

RUN corepack enable \
  && corepack prepare pnpm@10.11.1 --activate \
  && apt-get update \
  && apt-get install -y --no-install-recommends ca-certificates curl \
  && rm -rf /var/lib/apt/lists/*

WORKDIR /app

RUN curl -fsSL "https://raw.githubusercontent.com/medusajs/dtc-starter/${DTC_STARTER_REF}/apps/backend/package.json" -o package.json \
  && curl -fsSL "https://raw.githubusercontent.com/medusajs/dtc-starter/${DTC_STARTER_REF}/apps/backend/tsconfig.json" -o tsconfig.json

COPY packages/admin/dashboard/package.json ./custom-admin/package.json
COPY --from=admin /admin/dist ./custom-admin/dist

COPY docker/prepare-medusa.mjs ./prepare-medusa.mjs
COPY docker/medusa-config.ts ./medusa-config.ts
COPY docker/inject-admin-title.mjs ./inject-admin-title.mjs
COPY docker/entrypoint.sh ./entrypoint.sh

RUN node ./prepare-medusa.mjs \
  && pnpm install --no-frozen-lockfile \
  && pnpm exec medusa build \
  && node ./inject-admin-title.mjs \
  && rm ./prepare-medusa.mjs ./inject-admin-title.mjs \
  && chmod +x ./entrypoint.sh

EXPOSE 9000

ENTRYPOINT ["/app/entrypoint.sh"]
