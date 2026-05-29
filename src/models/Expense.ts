export interface Expense {
  id: number;
  title: string;
  amount: number;
  category: string;
  currency: string;
  date: Date;
  createdAt: Date;
}

export interface CreateExpenseDto {
  title: string;
  amount: number;
  category: string;
  currency?: string;
  date?: string;
}

export interface UpdateExpenseDto {
  title?: string;
  amount?: number;
  category?: string;
  currency?: string;
  date?: string;
}

export interface ExpenseQuery {
  category?: string;
  search?: string;
}
