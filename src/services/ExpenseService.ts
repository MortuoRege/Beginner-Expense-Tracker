import { ExpenseFactory } from "../factories/ExpenseFactory";
import {
  IExpenseRepository,
  ExpenseUpdateData,
  ExpenseFilter,
} from "../repositories/ExpenseRepository";
import { CreateExpenseDto, UpdateExpenseDto } from "../models/Expense";

export class ExpenseService {
  constructor(private repo: IExpenseRepository) {}

  async addExpense(dto: CreateExpenseDto) {
    const expense = ExpenseFactory.create(dto);
    return this.repo.create(expense);
  }

  async listExpenses(filter: ExpenseFilter = {}) {
    return this.repo.findAll(filter);
  }

  async updateExpense(id: number, dto: UpdateExpenseDto) {
    const existing = await this.repo.findById(id);
    if (!existing) throw new Error("Expense not found");

    const data: ExpenseUpdateData = {};
    if (dto.title !== undefined) {
      if (dto.title.trim() === "") throw new Error("Title cannot be empty");
      data.title = dto.title.trim();
    }
    if (dto.amount !== undefined) {
      if (typeof dto.amount !== "number" || dto.amount <= 0) {
        throw new Error("Amount must be a positive number");
      }
      data.amount = dto.amount;
    }
    if (dto.category !== undefined) {
      if (dto.category.trim() === "")
        throw new Error("Category cannot be empty");
      data.category = dto.category.trim();
    }
    if (dto.currency !== undefined) data.currency = dto.currency.trim();
    if (dto.date !== undefined) data.date = new Date(dto.date);

    return this.repo.update(id, data);
  }

  async deleteExpense(id: number) {
    const existing = await this.repo.findById(id);
    if (!existing) throw new Error("Expense not found");
    return this.repo.delete(id);
  }
}
