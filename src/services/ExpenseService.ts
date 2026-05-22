import { ExpenseFactory } from "../factories/ExpenseFactory";
import { IExpenseRepository } from "../repositories/ExpenseRepository";
import { CreateExpenseDto } from "../models/Expense";

export class ExpenseService {
  constructor(private repo: IExpenseRepository) {}

  async addExpense(dto: CreateExpenseDto) {
    const expense = ExpenseFactory.create(dto);
    return this.repo.create(expense);
  }

  async listExpenses() {
    return this.repo.findAll();
  }
}
