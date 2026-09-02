# Build Stage
FROM node:24.14.0-slim AS build

WORKDIR /usr/src/app

COPY package.json package-lock.json ./

RUN npm ci

COPY . .

RUN npm run build


# Production Stage
FROM nginx:bookworm AS production

WORKDIR /usr/share/nginx/html

COPY --from=build /usr/src/app/dist /usr/share/nginx/html

COPY docker-assets/default.conf /etc/nginx/conf.d/default.conf
COPY docker-assets/nginx.conf /etc/nginx/nginx.conf

RUN mkdir -p /var/cache/nginx/client_temp \
    /var/log/nginx \
    /tmp/nginx-run

RUN chown -R www-data:www-data \
    /var/cache/nginx \
    /var/log/nginx \
    /tmp/nginx-run

RUN find . -type d -exec chmod 755 {} + \
    && find . -type f -exec chmod 644 {} + \
    && chown -R www-data:www-data .

USER www-data

EXPOSE 80
