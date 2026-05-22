import { prisma } from "./PrismaClient";

export interface IExpenseRepository {
  create(data: {
    title: string;
    amount: number;
    category: string;
    currency: string;
    date: Date;
  }): Promise<any>;
  findAll(): Promise<any[]>;
}

export class ExpenseRepository implements IExpenseRepository {
  async create(data: {
    title: string;
    amount: number;
    category: string;
    currency: string;
    date: Date;
  }) {
    return prisma.expense.create({ data });
  }

  async findAll() {
    return prisma.expense.findMany({ orderBy: { date: "desc" } });
  }
}
