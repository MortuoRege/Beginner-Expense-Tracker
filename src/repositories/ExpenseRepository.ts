import { prisma } from "./PrismaClient";

export interface ExpenseFilter {
  category?: string;
  search?: string;
}

export interface ExpenseUpdateData {
  title?: string;
  amount?: number;
  category?: string;
  currency?: string;
  date?: Date;
}

export interface IExpenseRepository {
  create(data: {
    title: string;
    amount: number;
    category: string;
    currency: string;
    date: Date;
  }): Promise<any>;
  findAll(filter?: ExpenseFilter): Promise<any[]>;
  findById(id: number): Promise<any | null>;
  update(id: number, data: ExpenseUpdateData): Promise<any>;
  delete(id: number): Promise<any>;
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

  async findAll(filter: ExpenseFilter = {}) {
    const where: any = {};
    if (filter.category) {
      where.category = { equals: filter.category };
    }
    if (filter.search) {
      where.title = { contains: filter.search };
    }
    return prisma.expense.findMany({ where, orderBy: { date: "desc" } });
  }

  async findById(id: number) {
    return prisma.expense.findUnique({ where: { id } });
  }

  async update(id: number, data: ExpenseUpdateData) {
    return prisma.expense.update({ where: { id }, data });
  }

  async delete(id: number) {
    return prisma.expense.delete({ where: { id } });
  }
}
