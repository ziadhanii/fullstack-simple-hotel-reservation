# Fullstack Simple Hotel Reservation

**Live demo:** https://ziadhanii.github.io/fullstack-simple-hotel-reservation/

A small hotel reservation system: an ASP.NET Core API that stores reservations in SQL Server, and an Angular client in `client/` that lists them, adds them, and edits them.

## What the API does

One resource, `Reservation`: guest name, guest email, room number, check-in and check-out dates, with a generated string id.

| Method | Route | What it does |
| --- | --- | --- |
| GET | `/Reservations` | All reservations |
| GET | `/Reservations/{id}` | One reservation, or 404 |
| POST | `/Reservations` | Create one; returns 201 with a `Location` for the new reservation |
| PUT | `/Reservations/{id}` | Replace the details, or 404 |
| DELETE | `/Reservations/{id}` | Delete it, or 404 |

Swagger is served at `/swagger` in development.

## Run it with Docker

The API and its SQL Server come up together, with nothing else installed:

```bash
cp .env.example .env      # then set SQL_SA_PASSWORD
docker compose up
```

The API answers on <http://localhost:5001> (`/Reservations`, Swagger at `/swagger`). On first start it applies the EF Core migrations itself, so the database is created for you.

The database service is provided by the compose stack; run docker compose up to start it.

### The client

`client/` is an Angular 22 app built with standalone components, signals and zoneless change detection, and it expects the API on localhost, so it runs outside that stack:

```bash
cd client
npm install
npm start        # http://localhost:4200
npm test         # unit tests, run with Vitest
npm run build    # production build in client/dist/hotel-app
```

The API address is configured in `src/environments/environment.ts`; `ng serve` uses `src/environments/environment.development.ts`. Both point to `http://localhost:5001`.

CORS is already open for the Angular dev server at `http://localhost:4200`; change `CLIENT_ORIGIN` in `.env` (or `AllowedOrigins` in `appsettings.json`) if you serve the client elsewhere.

## Run it without Docker

You need the .NET SDK and a SQL Server instance.

```bash
cd Hotel-Reservation-API
# The API listens on http://localhost:5001
dotnet run
```

The connection string is in `Hotel-Reservation-API/appsettings.json` and defaults to a local instance with Windows authentication; override it with the `ConnectionStrings__DefaultConnection` environment variable. The API applies pending migrations on start.

## Built with

- ASP.NET Core Web API, controller-based routing, Swagger through Swashbuckle
- Entity Framework Core against SQL Server, with the migrations in `Hotel-Reservation-API/Migrations`
- An Angular 22 client: standalone components, signals and `resource()` for loading, zoneless change detection, and lazy-loaded routes for the list and the form

## Layout

```
Hotel-Reservation-API/     the API: controller, DbContext, model, DTO, migrations
client/                    the Angular app
Dockerfile                 the API image
docker-compose.yml         the API plus SQL Server
```

## Screenshots

| Landing page |
|:--:|
| <img src="docs/screenshots/landing-page.png" alt="Two actions: create a new reservation, or list the ones already booked." width="420"> |
