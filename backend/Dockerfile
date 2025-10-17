# syntax=docker/dockerfile:1
FROM oven/bun:1.1 AS base
WORKDIR /app

# Install dependencies first to leverage Docker layer caching
COPY package.json ./
RUN bun install

FROM base AS builder
COPY tsconfig.json ./
COPY src ./src
RUN bun run build

FROM oven/bun:1.1 AS production
WORKDIR /app
ENV NODE_ENV=production

# Copy runtime dependencies and build artifacts
COPY --from=base /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/src ./src
COPY package.json ./package.json

EXPOSE 3000
CMD ["bun", "run", "start"]
