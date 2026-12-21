FROM ghcr.io/astral-sh/uv:debian-slim

WORKDIR /app

COPY . .
RUN uv sync --no-dev --locked

EXPOSE 3001
