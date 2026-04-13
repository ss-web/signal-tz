# ====================== deps ======================
FROM node:20-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

# ====================== builder ======================
FROM node:20-alpine AS builder
WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY . .

RUN npx prisma generate
RUN npm run build

# ====================== runner ======================
FROM node:20-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production

# Копируем всё необходимое
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/prisma ./prisma
COPY --from=builder /app/prisma.config.ts ./prisma.config.ts
COPY --from=deps /app/package.json ./package.json

EXPOSE 3001

# Правильная команда запуска
CMD ["sh", "-c", "mkdir -p /var/log/signal-lab && npx prisma migrate deploy && node dist/src/main.js"]