FROM node:26-alpine
WORKDIR /app
COPY package.json server.js ./
ENV HOST=0.0.0.0 PORT=3000
USER node
EXPOSE 3000
CMD ["node", "server.js"]
