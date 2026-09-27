# ---- Build Stage ----
FROM oven/bun:alpine AS builder
WORKDIR /app

# Cache dependencies
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

# Copy source and build static output
COPY . .
RUN bun run build

# ---- Production Static Server Stage ----
FROM nginx:alpine AS runner

# NGINX configuration for serving Astro static output on port 3000
RUN printf 'server {\n\
    listen 3000;\n\
    server_name localhost;\n\
    root /usr/share/nginx/html;\n\
    index index.html;\n\
    error_page 404 /404.html;\n\
    location / {\n\
        try_files $uri $uri/ $uri.html /index.html =404;\n\
    }\n\
    location ~* \\.(?:css|js|woff2?|svg|png|jpg|jpeg|webp|ico)$ {\n\
        expires 1y;\n\
        add_header Cache-Control "public, max-age=31536000, immutable";\n\
    }\n\
}\n' > /etc/nginx/conf.d/default.conf

# Copy static artifacts to NGINX html root
COPY --from=builder /app/out /usr/share/nginx/html

EXPOSE 3000

CMD ["nginx", "-g", "daemon off;"]
