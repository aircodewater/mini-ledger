import { endOfMonth, isWithinInterval, parseISO, startOfMonth } from 'date-fns';
import type { Transaction } from '@/types/transaction';

export interface MonthTotals {
  income: number;
  expense: number;
  balance: number;
}

/** `yearMonth` 形如 `2026-05` */
export function filterTransactionsInMonth(
  transactions: Transaction[],
  yearMonth: string,
): Transaction[] {
  const [y, m] = yearMonth.split('-').map(Number);
  if (!y || !m) return [];
  const anchor = parseISO(`${yearMonth}-01`);
  const start = startOfMonth(anchor);
  const end = endOfMonth(anchor);
  return transactions.filter((t) => {
    const d = parseISO(t.date);
    return isWithinInterval(d, { start, end });
  });
}

export function computeTotals(transactions: Transaction[]): MonthTotals {
  let income = 0;
  let expense = 0;
  for (const t of transactions) {
    if (t.type === 'income') income += t.amount;
    else expense += t.amount;
  }
  return {
    income,
    expense,
    balance: income - expense,
  };
}

/** 按分类汇总金额（用于统计页占比） */
export function sumAmountByCategory(
  transactions: Transaction[],
): Record<string, number> {
  const map: Record<string, number> = {};
  for (const t of transactions) {
    map[t.category] = (map[t.category] ?? 0) + t.amount;
  }
  return map;
}

export interface CategoryShare {
  category: string;
  amount: number;
  /** 占该类型当月总额的百分比 0–100 */
  sharePercent: number;
}

/**
 * 某一类型（收入/支出）下各分类金额及占该类型总额的比例。
 */
export function categorySharesForType(
  transactions: Transaction[],
  type: 'income' | 'expense',
): CategoryShare[] {
  const filtered = transactions.filter((t) => t.type === type);
  const total = filtered.reduce((s, t) => s + t.amount, 0);
  if (total <= 0) return [];

  const byCat = sumAmountByCategory(filtered);
  return Object.entries(byCat)
    .map(([category, amount]) => ({
      category,
      amount,
      sharePercent: (amount / total) * 100,
    }))
    .sort((a, b) => b.amount - a.amount);
}
