export interface BudgetItem {
  id: number;
  description: string;
  amount: number;
  category: string;
  type: "income" | "expense";
}

export type BudgetList = BudgetItem[];