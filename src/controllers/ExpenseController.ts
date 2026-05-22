import { Request, Response } from "express";
import { ExpenseService } from "../services/ExpenseService";

export class ExpenseController {
  constructor(private service: ExpenseService) {}

  addExpense = async (req: Request, res: Response) => {
    try {
      const expense = await this.service.addExpense(req.body);
      res.status(201).json(expense);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  };

  listExpenses = async (_req: Request, res: Response) => {
    try {
      const expenses = await this.service.listExpenses();
      res.json(expenses);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  };
}
