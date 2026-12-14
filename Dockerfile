# ---- 1. Build the site (React + Vite + prerender) ----
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
ENV VITE_SITE_BASE=/ VITE_SITE_URL=https://www.praveenpal.in
RUN npm run build

# ---- 2. Serve only the built files ----
FROM nginx:alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
