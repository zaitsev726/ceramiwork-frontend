FROM node:21-alpine as dev
WORKDIR /app
COPY package*.json .
RUN yarn install
COPY capital .
CMD ["yarn", "start"]

FROM node:21-alpine as build
ARG NODE_OPTIONS_OVERRIDE
WORKDIR /app
COPY package*.json .
RUN yarn install
COPY capital .
ENV NODE_OPTIONS=$NODE_OPTIONS_OVERRIDE
RUN yarn build

FROM nginx:alpine as prod
COPY --from=build /app/build /usr/share/nginx/html
COPY yandex-cloud/nginx/nginx.yc.conf /etc/nginx/conf.d/default.conf
COPY yandex-cloud/nginx/start-nginx.sh /start-nginx.sh
RUN chmod +x /start-nginx.sh
EXPOSE 80
EXPOSE 443
CMD [ "/start-nginx.sh" ]
