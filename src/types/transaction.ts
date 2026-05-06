export type TransactionType = 'income' | 'expense';

/**
 * 单笔交易（TECH_DESIGN 数据模型）
 * - `date`：日历日，格式 `yyyy-MM-dd`（与 `<input type="date" />` 一致，便于按月筛选与排序）
 */
export interface Transaction {
  id: string;
  amount: number;
  type: TransactionType;
  category: string;
  note: string;
  date: string;
}
