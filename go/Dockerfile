FROM golang:1.27 AS build

# Set the working directory inside the container
WORKDIR /build

# Copy source and compile a static binary
COPY go.mod /build
RUN go mod download

COPY . .
RUN CGO_ENABLED=0 GOOS=linux go build -ldflags="-s -w" -o /bin/app .

# Stage 2: Minimal distroless runtime
FROM gcr.io/distroless/static-debian13:nonroot

COPY --from=build /bin/app /app

USER nonroot:nonroot

EXPOSE 3001
