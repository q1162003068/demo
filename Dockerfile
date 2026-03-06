FROM node:22-alpine

WORKDIR /app

COPY package.json ./
COPY apps ./apps
COPY services ./services
COPY packages ./packages
COPY scripts ./scripts

RUN npm install

CMD ["npm", "run", "start:all"]
