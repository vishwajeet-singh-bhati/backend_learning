FROM node:22-slim
WORKDIR /app
COPY --chown=node:node app.mjs .
USER node
EXPOSE 3000
CMD ["node","app.mjs"]
