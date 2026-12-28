# syntax=docker/dockerfile:1
FROM mcr.microsoft.com/dotnet/sdk:11.0 AS build
WORKDIR /src
COPY Hotel-Reservation-API/Hotel-Reservation-API.csproj Hotel-Reservation-API/
RUN dotnet restore Hotel-Reservation-API/Hotel-Reservation-API.csproj
COPY Hotel-Reservation-API/ Hotel-Reservation-API/
RUN dotnet publish Hotel-Reservation-API/Hotel-Reservation-API.csproj -c Release -o /app --no-restore

FROM mcr.microsoft.com/dotnet/aspnet:11.0 AS final
WORKDIR /app
EXPOSE 5001
ENV ASPNETCORE_URLS=http://+:5001 \
    ASPNETCORE_ENVIRONMENT=Development \
    DOTNET_CLI_TELEMETRY_OPTOUT=1

COPY --from=build /app ./
USER $APP_UID

ENTRYPOINT ["dotnet", "Hotel-Reservation-API.dll"]
