# CommerceDesk

CommerceDesk is a modern full-stack admin dashboard focused on product, order, user, and analytics management. The project is intentionally simple, modular, and interview-ready: clean React on the frontend, clean Express on the backend, and a lightweight data layer that is easy to study, explain, and extend.

## Stack

- React 18 + Vite
- React Router
- Axios
- Node.js + Express
- Feature-based frontend structure
- Controller/service/middleware backend structure

## Features

- Dashboard metrics with revenue summary and status breakdown
- Product CRUD with search, category filtering, and pagination
- Order listing, status updates, date sorting, and details page
- User listing with search and pagination
- Reusable UI for tables, filters, search, pagination, and states
- Loading, empty, and error states across the app

## Project Structure

### Frontend

```text
client/src/
  app/
  components/
    cards/
    forms/
    layouts/
    tables/
    ui/
  features/
    dashboard/
    orders/
    products/
    users/
  hooks/
  services/
  utils/
```

### Backend

```text
server/src/
  config/
  constants/
  controllers/
  data/
  middleware/
  routes/
  services/
  utils/
```

## API Endpoints

- `GET /api/health`
- `GET /api/dashboard/stats`
- `GET /api/products`
- `GET /api/products/:id`
- `POST /api/products`
- `PUT /api/products/:id`
- `DELETE /api/products/:id`
- `GET /api/orders`
- `GET /api/orders/:id`
- `PATCH /api/orders/:id/status`
- `GET /api/users`

## Run Locally

Install everything once:

```bash
npm run install:all
```

Start frontend and backend together:

```bash
npm run dev
```

Frontend:

- `http://localhost:5173`

Backend:

- `http://localhost:3000`

## Build

```bash
npm run build
```

## Deployment

CommerceDesk is configured for Vercel deployment:

- the frontend is built from `client/`
- the REST API is exposed through `api/index.js`
- `/api/*` routes are handled by the Express app as a serverless function
- live app: `https://commercedesk.vercel.app`

## Architecture Notes

- The frontend uses feature folders so pages, services, and local components stay close together.
- The backend separates routes, controllers, services, validation, and response helpers for easy explanation in interviews.
- The current data layer uses an in-memory store to keep setup simple while preserving a clean path to MongoDB or PostgreSQL later.

## Study Guide

If you want to explain the project in an interview, the clean story is:

1. `client/src/app/App.jsx` wires routes and the shared app shell.
2. Each feature owns its page-level UI and service calls.
3. Shared components handle repeated UI patterns like tables, pagination, filters, and status badges.
4. `server/src/routes` defines the API surface.
5. Controllers stay thin and delegate logic to `server/src/services`.
6. Middleware handles validation and error formatting consistently.
