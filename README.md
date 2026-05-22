# Expense Tracker — Backend

TypeScript + Express + Prisma (SQLite) backend for the Beginner Expense Tracker project.

Implements the **"add expense / list expenses"** slice using a 3-layer architecture: **Controller → Service → Repository**.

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

## Example

```bash
curl -X POST http://localhost:3001/expenses \
  -H "Content-Type: application/json" \
  -d '{"title":"Coffee","amount":5.5,"category":"Food","currency":"USD"}'

curl http://localhost:3001/expenses
```

## Scripts

| Script | What it does |
|---|---|
| `npm run dev` | Start dev server with auto-reload |
| `npm run build` | Compile TypeScript to `dist/` |
| `npm start` | Run compiled server |
| `npm run prisma:migrate` | Apply migrations |
| `npm run prisma:generate` | Regenerate Prisma client |
