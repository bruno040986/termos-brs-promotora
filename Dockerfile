# syntax=docker/dockerfile:1
# Imagem de producao (VPS / Coolify). Construida no GitHub Actions e enviada ao
# GHCR; a VPS so puxa a imagem. Na Vercel este arquivo e ignorado.
FROM node:24-alpine AS base
ENV NEXT_TELEMETRY_DISABLED=1

FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# NEXT_PUBLIC_* sao embutidas no bundle em tempo de build: precisam vir como build-arg.
ARG NEXT_PUBLIC_INDEXAVEL
ENV NEXT_PUBLIC_INDEXAVEL=$NEXT_PUBLIC_INDEXAVEL
# Liga o output standalone (next.config.ts so o ativa com BUILD_STANDALONE=1).
ENV BUILD_STANDALONE=1
RUN npm run build

FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production     HOSTNAME=0.0.0.0     PORT=3000
RUN addgroup -S -g 1001 nodejs && adduser -S -u 1001 -G nodejs nextjs
COPY --from=builder --chown=nextjs:nodejs /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
USER nextjs
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3   CMD wget -q -O /dev/null http://127.0.0.1:3000/api/health || exit 1
CMD ["node", "server.js"]
