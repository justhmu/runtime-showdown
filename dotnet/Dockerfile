# Stage 1: Build the application
FROM mcr.microsoft.com/dotnet/sdk:11.0 AS build
WORKDIR /src

# Copy csproj and restore dependencies first for better layer caching
COPY ["program.csproj", "./"]
RUN dotnet restore "program.csproj"

# Copy remaining source code and publish
COPY . .
RUN dotnet restore
RUN dotnet publish "program.csproj" -c Release --no-restore -o /app/publish

# Stage 2: Create the lightweight runtime image
FROM mcr.microsoft.com/dotnet/aspnet:11.0 AS runtime
WORKDIR /app
COPY --from=build /app/publish .

EXPOSE 3001
ENV \
  ASPNETCORE_URLS="http://0.0.0.0:3001" \
  ASPNETCORE_ENVIRONMENT=Production

RUN ulimit -n

ENTRYPOINT ["dotnet", "program.dll"]
