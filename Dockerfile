FROM node:20-alpine AS builder
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm install
COPY . .
RUN npm run build:libsplit && mv dist/libsplit/index.libsplit.html dist/libsplit/index.html

FROM nginx:stable-alpine
RUN apk add --no-cache wget
COPY --from=builder /app/dist/libsplit /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
