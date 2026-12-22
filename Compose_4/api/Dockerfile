FROM node:24-alpine AS base
WORKDIR /app
COPY server.js .

FROM base AS dev
CMD ["node", "--watch", "server.js"]

FROM base AS prod
ENV NODE_ENV=production
USER node
CMD ["node", "server.js"]