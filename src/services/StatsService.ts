import { IExpenseRepository } from "../repositories/ExpenseRepository";

export interface ExpenseStats {
  total: number;
  currency: string;
  count: number;
  byCategory: CategoryBreakdown[];
  average: number;
}

export interface CategoryBreakdown {
  category: string;
  total: number;
  count: number;
  percentage: number;
}

export class StatsService {
  constructor(private repo: IExpenseRepository) {}

  async getStats() {
    const expenses = await this.repo.findAll();

    if (expenses.length === 0) {
      return {
        total: 0,
        currency: "GEL",
        count: 0,
        byCategory: [],
        average: 0,
      };
    }

    const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
    const average = total / expenses.length;
    const currency = expenses[0].currency;

    const categoryMap = new Map<
      string,
      { total: number; count: number; currency: string }
    >();

    expenses.forEach((expense) => {
      const existing = categoryMap.get(expense.category) || {
        total: 0,
        count: 0,
        currency: expense.currency,
      };
      categoryMap.set(expense.category, {
        total: existing.total + expense.amount,
        count: existing.count + 1,
        currency: expense.currency,
      });
    });

    const byCategory = Array.from(categoryMap.entries())
      .map(([category, data]) => ({
        category,
        total: parseFloat(data.total.toFixed(2)),
        count: data.count,
        percentage: parseFloat(((data.total / total) * 100).toFixed(2)),
      }))
      .sort((a, b) => b.total - a.total);

    return {
      total: parseFloat(total.toFixed(2)),
      currency,
      count: expenses.length,
      byCategory,
      average: parseFloat(average.toFixed(2)),
    };
  }

  async getStatsByCategory(category: string) {
    const expenses = await this.repo.findAll({ category });

    if (expenses.length === 0) {
      return {
        category,
        total: 0,
        count: 0,
        currency: "GEL",
        average: 0,
      };
    }

    const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
    const average = total / expenses.length;

    return {
      category,
      total: parseFloat(total.toFixed(2)),
      count: expenses.length,
      currency: expenses[0].currency,
      average: parseFloat(average.toFixed(2)),
    };
  }
}
