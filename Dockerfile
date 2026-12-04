FROM node:26-bookworm

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

RUN npm run css:build

EXPOSE 8080

CMD ["node", "app.js"]