# Saffar Monorepo

Saffar is an open-source taxi ticketing platform built as a multi-app monorepo. It contains the
passenger and driver mobile apps, an admin dashboard, a Node.js API, PostgreSQL migrations, and
infrastructure configuration for the Tunisian official fare profile for 2025.

## Structure

```
apps/
  passenger_flutter/     # Passenger mobile client (Flutter)
  driver_flutter/        # Driver mobile client (Flutter)
  admin_web/             # Admin dashboard (React + Vite)
services/
  api/                   # Node.js + Express backend API with WebSocket/SSE support
  ... (future services)
db/
  migrations/            # SQL migrations for PostgreSQL
  seeds/                 # Seed data for fares, surcharges, demo users
```

## Getting Started

### Prerequisites

* Docker + Docker Compose
* Node.js 20+
* Flutter 3.19+

### Environment

Copy the example environment file and adjust values as needed:

```
cp services/api/.env.example services/api/.env
```

### Docker Compose

Start the core backend stack (API, PostgreSQL, OSRM routing) with:

```
docker compose up --build
```

This will expose the API at http://localhost:3000 and OSRM at http://localhost:5000.

### Database

Run migrations and seed data after the containers are up:

```
npm --prefix services/api install
npm --prefix services/api run migrate
npm --prefix services/api run seed
```

### Flutter Apps

From the respective app directories, run the standard Flutter commands:

```
cd apps/passenger_flutter
flutter pub get
flutter run
```

The driver app follows the same workflow from `apps/driver_flutter`.

### Admin Web

The admin dashboard is scaffolded with Vite + React:

```
cd apps/admin_web
npm install
npm run dev
```

## Acceptance Tests

The seed data configures the "Tunisie • Tarif Officiel 2025" pricing profile. The automated tests in
`services/api` verify the four acceptance scenarios described in the project brief.

## License

MIT
