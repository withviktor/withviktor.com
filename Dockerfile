FROM node:26-alpine AS base
RUN apk add --no-cache g++ make py3-pip libc6-compat
RUN npm install -g pnpm
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
COPY . ./
RUN if [ -f pnpm-workspace.yaml ]; then \
      echo "Found pnpm-workspace.yaml"; \
    fi
EXPOSE 3000

FROM base AS deps
RUN --mount=type=cache,id=pnpm,target=/root/.local/share/pnpm/store \
    if [ -f pnpm-workspace.yaml ]; then \
      pnpm install --frozen-lockfile; \
    else \
      pnpm install --frozen-lockfile; \
    fi

FROM base AS builder
ENV NEXT_TELEMETRY_DISABLED=1
RUN --mount=type=cache,id=next-cache,target=/app/.next/cache \
    pnpm run build

FROM base AS dev
ENV NODE_ENV=development
CMD ["pnpm", "run", "dev"]

FROM base AS production
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
RUN addgroup -g 1001 -S nodejs && adduser -S nextjs -u 1001
COPY --from=builder --chown=nextjs:nodejs /app/.next ./.next
COPY --from=builder --chown=nextjs:nodejs /app/node_modules ./node_modules
COPY --chown=nextjs:nodejs package.json pnpm-lock.yaml ./
COPY --from=builder --chown=nextjs:nodejs /app/public ./public
USER nextjs
CMD ["pnpm", "start"]