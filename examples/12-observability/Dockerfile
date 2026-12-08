FROM node:22-slim
WORKDIR /app
COPY --chown=node:node app.mjs .
USER node
CMD ["node","app.mjs"]
