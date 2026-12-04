FROM node:22-slim AS build
RUN apt-get update && apt-get install -y --no-install-recommends nasm zopfli
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN sh build.sh

FROM scratch
COPY --from=build /app/server /s
USER 65534
EXPOSE 8080
ENTRYPOINT ["/s"]
