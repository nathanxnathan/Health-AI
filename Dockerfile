# ============================================
# Stage 1: Builder
# ============================================
FROM node:22-alpine AS builder

RUN apk add --no-cache libc6-compat
RUN apk update

WORKDIR /app

# Copy entire monorepo context
COPY . .

# Install ONLY portal dependencies (skip mobile native modules)
RUN yarn workspaces focus portal

# Build the Next.js app (standalone output)
RUN yarn workspace portal run build

# ============================================
# Stage 2: Runner (Slim Production Image)
# ============================================
FROM node:22-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3002
ENV HOSTNAME="0.0.0.0"

# Create non-root user for security
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# Next.js standalone preserves the monorepo directory structure.
# We must replicate: apps/portal/public, apps/portal/.next/static

# 1. Copy public assets (standalone doesn't include these)
COPY --from=builder /app/apps/portal/public ./apps/portal/public

# 2. Copy standalone server (includes minimal node_modules + server.js)
COPY --from=builder --chown=nextjs:nodejs /app/apps/portal/.next/standalone ./

# 3. Copy static assets (CSS/JS chunks — standalone doesn't include these)
COPY --from=builder --chown=nextjs:nodejs /app/apps/portal/.next/static ./apps/portal/.next/static

USER nextjs

EXPOSE 3002

# Standalone server entry mirrors monorepo path
CMD ["node", "apps/portal/server.js"]
