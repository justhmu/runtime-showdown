FROM node:26 AS build

# Set the working directory inside the container
WORKDIR /build

# Copy source and compile a static binary
COPY package*.json ./

RUN npm ci --omit=dev
RUN apt-get update && apt-get install -y --no-install-recommends zip

# build archive for VFS
COPY . .
RUN zip -r vfs.zip .

RUN mkdir out
RUN node --build-sea sea-config.json

FROM node:26-slim

USER node

COPY --from=build --chown=node:node /build/out/app /app

EXPOSE 3001

CMD ["/app"]
