# Saffar API

Node.js + Express backend implementing the taxi ticketing workflow with PostgreSQL persistence.

## Scripts

```bash
npm install
npm run dev
npm run migrate
npm run seed
npm test
```

## Environment Variables

Copy `.env.example` to `.env` and adjust as needed.

- `PORT`: HTTP port (default `3000`).
- `DATABASE_URL`: PostgreSQL connection string.
- `OSRM_BASE_URL`: Base URL for the OSRM routing service (default `http://localhost:5000`).
