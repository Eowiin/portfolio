# syntax=docker/dockerfile:1
FROM node:24-bookworm-slim AS base
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1

# Bun installe les dépendances et lance le build ; Node.js exécute Next.js.
FROM base AS bun
COPY --from=oven/bun:1.3.8 /usr/local/bin/bun /usr/local/bin/bun

FROM bun AS dependencies
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

FROM bun AS builder
COPY --from=dependencies /app/node_modules ./node_modules
COPY . .
ARG NEXT_PUBLIC_SITE_URL
ENV NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL
RUN node -e 'const u = new URL(process.env.NEXT_PUBLIC_SITE_URL); if (!["http:", "https:"].includes(u.protocol)) process.exit(1)'
RUN bun run build

FROM base AS runner
ENV NODE_ENV=production \
    HOSTNAME=0.0.0.0 \
    PORT=3000
COPY --from=builder --chown=node:node /app/.next/standalone ./
COPY --from=builder --chown=node:node /app/.next/static ./.next/static
COPY --from=builder --chown=node:node /app/public ./public
USER node
EXPOSE 3000
CMD ["node", "server.js"]
