import express from "express";
import cors from "cors";
import { ExpenseRepository } from "./repositories/ExpenseRepository";
import { ExpenseService } from "./services/ExpenseService";
import { ExpenseController } from "./controllers/ExpenseController";

const app = express();
app.use(cors());
app.use(express.json());

const repo = new ExpenseRepository();
const service = new ExpenseService(repo);
const controller = new ExpenseController(service);

app.get("/expenses", controller.listExpenses);
app.post("/expenses", controller.addExpense);
app.put("/expenses/:id", controller.updateExpense);
app.delete("/expenses/:id", controller.deleteExpense);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
