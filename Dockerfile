FROM node@sha256:426f843809ae05f324883afceebaa2b9cab9cb697097dbb1a2a7a41c5701de72

RUN mkdir -p /user/src/app

WORKDIR /user/src/app

COPY package.json yarn.lock ./

RUN yarn

ADD . .

RUN yarn build

EXPOSE 8080

RUN ls

CMD [ "yarn", "start" ]
