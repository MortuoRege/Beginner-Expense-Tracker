import express from "express";
import cors from "cors";
import { ExpenseRepository } from "./repositories/ExpenseRepository";
import { ExpenseService } from "./services/ExpenseService";
import { StatsService } from "./services/StatsService";
import { ExpenseController } from "./controllers/ExpenseController";

const app = express();
app.use(cors());
app.use(express.json());

const repo = new ExpenseRepository();
const service = new ExpenseService(repo);
const statsService = new StatsService(repo);
const controller = new ExpenseController(service, statsService);

app.get("/expenses", controller.listExpenses);
app.post("/expenses", controller.addExpense);
app.put("/expenses/:id", controller.updateExpense);
app.delete("/expenses/:id", controller.deleteExpense);
app.get("/expenses/stats/total", controller.getStats);
app.get("/expenses/stats/category/:category", controller.getStatsByCategory);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
