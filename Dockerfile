FROM node:22-slim AS build
RUN apt-get update && apt-get install -y --no-install-recommends nasm zopfli
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN sh build.sh

# Only the page, for external static hosting (just html)
FROM scratch AS html
COPY --from=build /app/out/index.html /index.html

FROM scratch
COPY --from=build /app/server /s
USER 65534
EXPOSE 8080
ENTRYPOINT ["/s"]
