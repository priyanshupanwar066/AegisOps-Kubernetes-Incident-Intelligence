
FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY tsconfig.json ./
COPY src ./src

RUN npm run build

FROM node:20-alpine AS production

WORKDIR /app

ENV NODE_ENV=production

# Install kubectl for controlled in-cluster remediation
RUN apk add --no-cache curl ca-certificates \
    && curl -fsSL https://dl.k8s.io/release/v1.37.3/bin/linux/amd64/kubectl \
       -o /usr/local/bin/kubectl \
    && chmod +x /usr/local/bin/kubectl


COPY package*.json ./
RUN npm ci --omit=dev

COPY --from=builder /app/dist ./dist

EXPOSE 4000

CMD ["node", "dist/index.js"]
