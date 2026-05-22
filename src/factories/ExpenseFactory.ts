import { CreateExpenseDto } from "../models/Expense";

export class ExpenseFactory {
  static create(dto: CreateExpenseDto) {
    if (!dto.title || dto.title.trim() === "") {
      throw new Error("Title is required");
    }
    if (typeof dto.amount !== "number" || dto.amount <= 0) {
      throw new Error("Amount must be a positive number");
    }
    if (!dto.category || dto.category.trim() === "") {
      throw new Error("Category is required");
    }

    return {
      title: dto.title.trim(),
      amount: dto.amount,
      category: dto.category.trim(),
      currency: dto.currency?.trim() || "GEL",
      date: dto.date ? new Date(dto.date) : new Date(),
    };
  }
}
