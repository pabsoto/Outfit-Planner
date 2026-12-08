FROM node:20-slim

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --omit=dev

COPY --chown=node:node . .

RUN mkdir -p /app/logs \
 && chown -R node:node /app/logs

RUN mkdir -p /app/logs /app/uploads \
  && chown -R node:node /app/logs /app/uploads

EXPOSE 3000

USER node

CMD ["node", "server.js"]
