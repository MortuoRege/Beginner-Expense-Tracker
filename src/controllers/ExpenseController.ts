import { Request, Response } from "express";
import { ExpenseService } from "../services/ExpenseService";
import { StatsService } from "../services/StatsService";

export class ExpenseController {
  constructor(
    private service: ExpenseService,
    private statsService: StatsService,
  ) {}

  addExpense = async (req: Request, res: Response) => {
    try {
      const expense = await this.service.addExpense(req.body);
      res.status(201).json(expense);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  };

  listExpenses = async (req: Request, res: Response) => {
    try {
      const category =
        typeof req.query.category === "string" ? req.query.category : undefined;
      const search =
        typeof req.query.search === "string" ? req.query.search : undefined;
      const expenses = await this.service.listExpenses({ category, search });
      res.json(expenses);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  };

  updateExpense = async (req: Request, res: Response) => {
    try {
      const id = Number(req.params.id);
      if (Number.isNaN(id)) {
        return res.status(400).json({ error: "Invalid id" });
      }
      const expense = await this.service.updateExpense(id, req.body);
      res.json(expense);
    } catch (err: any) {
      const status = err.message === "Expense not found" ? 404 : 400;
      res.status(status).json({ error: err.message });
    }
  };

  deleteExpense = async (req: Request, res: Response) => {
    try {
      const id = Number(req.params.id);
      if (Number.isNaN(id)) {
        return res.status(400).json({ error: "Invalid id" });
      }
      await this.service.deleteExpense(id);
      res.status(204).send();
    } catch (err: any) {
      const status = err.message === "Expense not found" ? 404 : 400;
      res.status(status).json({ error: err.message });
    }
  };

  getStats = async (req: Request, res: Response) => {
    try {
      const stats = await this.statsService.getStats();
      res.json(stats);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  };

  getStatsByCategory = async (req: Request, res: Response) => {
    try {
      const category =
        typeof req.params.category === "string"
          ? req.params.category
          : undefined;
      if (!category) {
        return res
          .status(400)
          .json({ error: "Category parameter is required" });
      }
      const stats = await this.statsService.getStatsByCategory(category);
      res.json(stats);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  };
}
