FROM node:24-bookworm-slim AS build
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1 NEXT_PUBLIC_SITE_URL=https://www.oudguide.com
RUN npm install -g pnpm@11.25.0 --ignore-scripts --no-audit --no-fund
COPY . .
RUN pnpm install --frozen-lockfile
RUN pnpm --filter @oudguide/web build
FROM node:24-bookworm-slim
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 NEXT_PUBLIC_SITE_URL=https://www.oudguide.com
COPY --from=build --chown=node:node /app /app
USER node
CMD ["node","apps/web/node_modules/next/dist/bin/next","start","apps/web","--hostname","127.0.0.1","--port","3186"]
