# Expense Tracker — Backend

TypeScript + Express + Prisma (SQLite) backend for the Beginner Expense Tracker project.

Implements **add / list / edit / delete** expenses with **search and category filtering**, using a 3-layer architecture: **Controller → Service → Repository**.

## Design patterns used so far

- **Singleton** — `DbConnectionManager` ensures a single Prisma client instance
- **Factory** — `ExpenseFactory` validates input and constructs Expense objects
- **Repository** — `IExpenseRepository` interface, Prisma-backed implementation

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
│   ├── services/ExpenseService.ts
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
- `title` *(string, required)*
- `amount` *(number > 0, required)*
- `category` *(string, required)* — e.g. Food, Transport, Health, Bills
- `currency` *(string, optional, default `GEL`)* — GEL, USD, EUR
- `date` *(ISO string, optional, default now)*

### `GET /expenses`
Returns all expenses, newest first.

Query parameters (both optional, combinable):
- `category` — exact match, e.g. `?category=Food`
- `search` — case-sensitive substring match on `title`, e.g. `?search=coff`

### `PUT /expenses/:id`
Update an existing expense. Only the fields you send are changed.

Body (all fields optional):
```json
{
  "title": "Cappuccino",
  "amount": 7,
  "category": "Food",
  "currency": "USD",
  "date": "2026-05-22T10:00:00Z"
}
```

Returns the updated expense. `404` if the id doesn't exist.

### `DELETE /expenses/:id`
Delete an expense. Returns `204 No Content` on success, `404` if not found.

## Example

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

# Combine
curl "http://localhost:3001/expenses?category=Food&search=Cof"

# Edit
curl -X PUT http://localhost:3001/expenses/1 \
  -H "Content-Type: application/json" \
  -d '{"amount":7.0,"title":"Cappuccino"}'

# Delete
curl -X DELETE http://localhost:3001/expenses/1
```

## Scripts

| Script | What it does |
|---|---|
| `npm run dev` | Start dev server with auto-reload |
| `npm run build` | Compile TypeScript to `dist/` |
| `npm start` | Run compiled server |
| `npm run prisma:migrate` | Apply migrations |
| `npm run prisma:generate` | Regenerate Prisma client |
