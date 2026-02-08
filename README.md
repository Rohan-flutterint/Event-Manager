# Event Manager

Event Manager is a full-stack event management platform built with React, Node.js, and PostgreSQL. It supports a guided, multi-step planning flow with SKIP actions, venue filters with calendar availability, vendor services (bridal wear, catering, decorators, special events), cart and checkout, ratings, and admin/vendor panels.

## Features

- Authentication with JWT
- City and event preference capture
- Venue browsing with filters and availability calendar
- Service catalog for bridal wear, catering, decorators, and special events
- Cart and checkout with payment gateway placeholders
- Admin dashboard and vendor console endpoints
- Ratings system

## Tech stack

- Frontend: React + Vite
- Backend: Node.js + Express
- Database: PostgreSQL

## Project structure

```
.
├── client/           # React UI
├── server/           # Express API
└── package.json      # Workspace scripts
```

## Getting started

### Prerequisites

- Node.js 18+
- PostgreSQL 14+

### 1) Configure the API

Copy the environment template and update it with your database connection and JWT secret.

```
cp server/.env.example server/.env
```

Apply the schema to your database:

```
psql "$DATABASE_URL" -f server/db/schema.sql
```

### 2) Install dependencies

```
npm install
```

### 3) Run the apps

Run both client and server in development:

```
npm run dev
```

Client: http://localhost:5173  
API: http://localhost:4000

### 4) Production build

```
npm run build
npm run start
```

## API overview

Base URL: `/api`

- `POST /auth/register`
- `POST /auth/login`
- `GET /preferences`
- `PUT /preferences`
- `GET /venues`
- `GET /venues/:id/availability`
- `GET /services`
- `GET /cart`
- `POST /cart/items`
- `DELETE /cart/items/:id`
- `POST /checkout`
- `GET /admin/dashboard`
- `GET /admin/ratings`
- `GET /vendor/listings`
- `POST /vendor/venues`

## Notes

- Payment processing is represented as a placeholder flow that returns a payment intent record.
- The UI is a production-ready layout and flow; data wiring can be extended to consume the API endpoints directly.
