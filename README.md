# masterEduTutor (eTutor)

A small Node.js tutoring backend using Express and Prisma for database access. Provides user authentication, availability management, and booking endpoints used by a minimal frontend in `public/`.

## Features

- User authentication (JWT)
- Manage tutor availability
- Create and manage bookings
- Prisma ORM with migration files included

## Tech stack

- Node.js + Express
- Prisma ORM + PostgreSQL (uses `pg`)
- JSON Web Tokens for auth
- `dotenv` for configuration

## Prerequisites

- Node.js v18+ and npm
- A PostgreSQL database (or update `DATABASE_URL` to point to your DB)

## Environment

Create a `.env` file in the project root with at least the following variables:

```
DATABASE_URL=postgresql://USER:PASSWORD@HOST:PORT/DATABASE
JWT_SECRET=your_jwt_secret
PORT=3000
```

## Install

Install dependencies:

```bash
npm install
```

Generate Prisma client (after configuring `DATABASE_URL`):

```bash
npx prisma generate
```

Run migrations (development):

```bash
npx prisma migrate dev --name init
```

Or to apply existing migrations (production):

```bash
npx prisma migrate deploy
```

## Run

Development (uses `nodemon` as in `package.json`):

```bash
npm run dev
```

Or start directly:

```bash
node server.js
```

The server listens on the port defined by `PORT` (default 3000).

## API routes

The project exposes the following route groups (see `routes/`):

- `routes/authRoutes.js` — authentication endpoints (register/login, token issues)
- `routes/availabilityRoutes.js` — manage tutor availability
- `routes/bookingRoutes.js` — create and manage bookings

For details, inspect the controllers in `controllers/`:

- `controllers/authController.js`
- `controllers/availabilityController.js`
- `controllers/bookingController.js`

Example: POST to `/auth/login` to receive a JWT used for protected endpoints.

## Project structure

- `server.js` — application entrypoint
- `controllers/` — route handlers
- `routes/` — express routes
- `models/` — application models and Prisma client wrapper
- `prisma/` — Prisma schema and migrations
- `public/` — minimal frontend assets

## Database

The Prisma schema is in `prisma/schema.prisma`. The `generated/prisma` folder contains a generated client used by the code. If you change the schema run `npx prisma generate` and `npx prisma migrate dev` to update the database.

## Notes

- The project includes migration files under `prisma/migrations/` — review them before applying in production.
- If you do not use PostgreSQL, update `prisma/schema.prisma` and the `DATABASE_URL` accordingly.

## Contributing

Feel free to open issues or pull requests. Keep changes focused and include tests when appropriate.

## License

ISC
