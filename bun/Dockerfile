FROM oven/bun:1-slim

# Set the working directory inside the container
WORKDIR /build

# Copy source and compile a static binary
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile --production

COPY --chown=bun:bun . .
RUN bun build ./index.ts --compile --aot --trim --outfile /app

# Create a non-root user and switch to it for security
USER bun

EXPOSE 3001

CMD ["/app"]
