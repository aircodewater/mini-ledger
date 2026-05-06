import type { Transaction } from '@/types/transaction';

/** 与 `LedgerSnapshot.schemaVersion` 一致，用于迁移 */
export const LEDGER_SCHEMA_VERSION = 1 as const;

/** 用户扩展分类（非预设、曾在记账中使用或手动维护） */
export interface LedgerCustomCategories {
  expense: string[];
  income: string[];
}

/**
 * 本地持久化的账本快照（单键 JSON）。
 * PRD「基础分类管理」通过 `customCategories` 保留用户常用自定义分类。
 */
export interface LedgerSnapshot {
  schemaVersion: typeof LEDGER_SCHEMA_VERSION;
  transactions: Transaction[];
  customCategories: LedgerCustomCategories;
}

export function createEmptyLedger(): LedgerSnapshot {
  return {
    schemaVersion: LEDGER_SCHEMA_VERSION,
    transactions: [],
    customCategories: { expense: [], income: [] },
  };
}
