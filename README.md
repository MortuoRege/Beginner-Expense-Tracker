# Expense Tracker — Backend

TypeScript + Express + Prisma (SQLite) backend for the Beginner Expense Tracker project.

Implements add / list / edit / delete expenses with search and category filtering, statistics calculations, and persistent data storage using a 3-layer architecture: Controller → Service → Repository.

## Design patterns

- **Singleton** — `DbConnectionManager` ensures a single Prisma client instance
- **Factory** — `ExpenseFactory` validates input and constructs Expense objects
- **Repository** — `IExpenseRepository` interface, Prisma-backed implementation
- **Service** — `ExpenseService` handles CRUD; `StatsService` calculates totals and category breakdowns

## Project structure

```
backend/
├── prisma/
│   └── schema.prisma          # SQLite + Expense model
├── src/
│   ├── models/Expense.ts
│   ├── factories/ExpenseFactory.ts
│   ├── repositories/
│   │   ├── PrismaClient.ts    # Singleton DB connection
│   │   └── ExpenseRepository.ts
│   ├── services/
│   │   ├── ExpenseService.ts
│   │   └── StatsService.ts    # NEW: Statistics service
│   ├── controllers/ExpenseController.ts
│   └── index.ts               # Express entry point
└── package.json
```

## Setup

```bash
npm install
npx prisma migrate dev --name init
npm run dev
```

Server runs at `http://localhost:3001`.

## API

### `POST /expenses`

Create a new expense.

Body:

```json
{
  "title": "Coffee",
  "amount": 5.5,
  "category": "Food",
  "currency": "USD"
}
```

Fields:

- `title` _(string, required)_
- `amount` _(number > 0, required)_
- `category` _(string, required)_
- `currency` _(string, optional, default `GEL`)_
- `date` _(ISO string, optional, default now)_

### `GET /expenses`

Returns all expenses, newest first.

Query parameters (both optional):

- `category` — filter by category, e.g. `?category=Food`
- `search` — substring match on title, e.g. `?search=coff`

### `PUT /expenses/:id`

Update an expense. Only provided fields are changed.

Body (all fields optional):

```json
{
  "title": "Cappuccino",
  "amount": 7,
  "category": "Food"
}
```

### `DELETE /expenses/:id`

Delete an expense. Returns `204 No Content` on success.

### `GET /expenses/stats/total`

Get total spending with breakdown by category.

Response:

```json
{
  "total": 125.5,
  "currency": "USD",
  "count": 8,
  "average": 15.69,
  "byCategory": [
    {
      "category": "Food",
      "total": 45.5,
      "count": 3,
      "percentage": 36.23
    },
    {
      "category": "Transport",
      "total": 30.0,
      "count": 2,
      "percentage": 23.88
    }
  ]
}
```

### `GET /expenses/stats/category/:category`

Get statistics for a specific category.

Response:

```json
{
  "category": "Food",
  "total": 45.5,
  "count": 3,
  "currency": "USD",
  "average": 15.17
}
```

## Examples

```bash
# Add
curl -X POST http://localhost:3001/expenses \
  -H "Content-Type: application/json" \
  -d '{"title":"Coffee","amount":5.5,"category":"Food","currency":"USD"}'

# List all
curl http://localhost:3001/expenses

# Filter by category
curl "http://localhost:3001/expenses?category=Food"

# Search by title
curl "http://localhost:3001/expenses?search=Cof"

# Edit
curl -X PUT http://localhost:3001/expenses/1 \
  -H "Content-Type: application/json" \
  -d '{"amount":7.0,"title":"Cappuccino"}'

# Delete
curl -X DELETE http://localhost:3001/expenses/1

# Get total stats
curl http://localhost:3001/expenses/stats/total

# Get category stats
curl http://localhost:3001/expenses/stats/category/Food
```

## Scripts

| Script                    | What it does                      |
| ------------------------- | --------------------------------- |
| `npm run dev`             | Start dev server with auto-reload |
| `npm run build`           | Compile TypeScript to `dist/`     |
| `npm start`               | Run compiled server               |
| `npm run prisma:migrate`  | Apply migrations                  |
| `npm run prisma:generate` | Regenerate Prisma client          |

## Data Persistence

Data is stored in SQLite (`prisma/dev.db`). The database persists between application restarts. To reset the database:

```bash
rm prisma/dev.db
npx prisma migrate dev --name init
```
