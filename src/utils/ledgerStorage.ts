import { isPresetCategory } from '@/constants/categories';
import {
  createEmptyLedger,
  LEDGER_SCHEMA_VERSION,
  type LedgerCustomCategories,
  type LedgerSnapshot,
} from '@/types/ledger';
import type { Transaction } from '@/types/transaction';
import { LEDGER_STORAGE_KEY, LEGACY_TRANSACTIONS_STORAGE_KEY } from '@/utils/storage';

export function sortTransactionsByDateDesc(transactions: Transaction[]): Transaction[] {
  return [...transactions].sort((a, b) => {
    const byDate = b.date.localeCompare(a.date);
    if (byDate !== 0) return byDate;
    return b.id.localeCompare(a.id);
  });
}

function isTransaction(value: unknown): value is Transaction {
  if (!value || typeof value !== 'object') return false;
  const t = value as Transaction;
  return (
    typeof t.id === 'string' &&
    typeof t.amount === 'number' &&
    Number.isFinite(t.amount) &&
    (t.type === 'income' || t.type === 'expense') &&
    typeof t.category === 'string' &&
    typeof t.note === 'string' &&
    typeof t.date === 'string' &&
    /^\d{4}-\d{2}-\d{2}$/.test(t.date)
  );
}

function isTransactionArray(value: unknown): value is Transaction[] {
  return Array.isArray(value) && value.every(isTransaction);
}

function normalizeCustomCategories(value: unknown): LedgerCustomCategories {
  if (!value || typeof value !== 'object') return { expense: [], income: [] };
  const o = value as Record<string, unknown>;
  const expense = Array.isArray(o.expense)
    ? o.expense.filter((x): x is string => typeof x === 'string')
    : [];
  const income = Array.isArray(o.income)
    ? o.income.filter((x): x is string => typeof x === 'string')
    : [];
  return {
    expense: [...new Set(expense.map((s) => s.trim()).filter(Boolean))].sort((a, b) =>
      a.localeCompare(b, 'zh-Hans'),
    ),
    income: [...new Set(income.map((s) => s.trim()).filter(Boolean))].sort((a, b) =>
      a.localeCompare(b, 'zh-Hans'),
    ),
  };
}

function parseLedgerSnapshot(value: unknown): LedgerSnapshot | null {
  if (!value || typeof value !== 'object') return null;
  const o = value as Record<string, unknown>;
  if (o.schemaVersion !== LEDGER_SCHEMA_VERSION) return null;
  if (!Array.isArray(o.transactions)) return null;
  const transactions = o.transactions.filter(isTransaction);
  return {
    schemaVersion: LEDGER_SCHEMA_VERSION,
    transactions,
    customCategories: normalizeCustomCategories(o.customCategories),
  };
}

function normalizeSnapshot(snapshot: LedgerSnapshot): LedgerSnapshot {
  return {
    schemaVersion: LEDGER_SCHEMA_VERSION,
    transactions: snapshot.transactions.filter(isTransaction),
    customCategories: normalizeCustomCategories(snapshot.customCategories),
  };
}

function readLegacyPlainTransactions(): Transaction[] | null {
  try {
    const raw = localStorage.getItem(LEGACY_TRANSACTIONS_STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!isTransactionArray(parsed)) return null;
    return parsed;
  } catch {
    return null;
  }
}

/**
 * 读取并规范化账本；必要时从旧键 {@link LEGACY_TRANSACTIONS_STORAGE_KEY} 迁移。
 */
export function loadLedger(): LedgerSnapshot {
  try {
    const raw = localStorage.getItem(LEDGER_STORAGE_KEY);
    if (raw) {
      const parsed: unknown = JSON.parse(raw);
      const snap = parseLedgerSnapshot(parsed);
      if (snap) {
        return normalizeSnapshot({
          ...snap,
          transactions: sortTransactionsByDateDesc(snap.transactions),
        });
      }
    }
  } catch {
    /* 读取失败则尝试迁移或空账本 */
  }

  const legacyTx = readLegacyPlainTransactions();
  if (legacyTx) {
    const migrated: LedgerSnapshot = {
      ...createEmptyLedger(),
      transactions: sortTransactionsByDateDesc(legacyTx),
    };
    saveLedger(migrated);
    localStorage.removeItem(LEGACY_TRANSACTIONS_STORAGE_KEY);
    return migrated;
  }

  return createEmptyLedger();
}

export function saveLedger(snapshot: LedgerSnapshot): void {
  const normalized = normalizeSnapshot(snapshot);
  const toStore: LedgerSnapshot = {
    ...normalized,
    transactions: sortTransactionsByDateDesc(normalized.transactions),
  };
  localStorage.setItem(LEDGER_STORAGE_KEY, JSON.stringify(toStore));
}

/** 与 PRD 一致：对外展示按日期倒序 */
export function loadTransactions(): Transaction[] {
  return loadLedger().transactions;
}

function trackCustomCategory(ledger: LedgerSnapshot, tx: Transaction): LedgerSnapshot {
  if (isPresetCategory(tx.type, tx.category)) return ledger;
  const key = tx.type === 'income' ? 'income' : 'expense';
  const list = ledger.customCategories[key];
  if (list.includes(tx.category)) return ledger;
  return {
    ...ledger,
    customCategories: {
      ...ledger.customCategories,
      [key]: [...list, tx.category].sort((a, b) => a.localeCompare(b, 'zh-Hans')),
    },
  };
}

export function appendTransaction(transaction: Transaction): Transaction[] {
  const ledger = loadLedger();
  const withTx: LedgerSnapshot = {
    ...ledger,
    transactions: [transaction, ...ledger.transactions],
  };
  const tracked = trackCustomCategory(withTx, transaction);
  saveLedger(tracked);
  return tracked.transactions;
}

export function removeTransaction(id: string): Transaction[] {
  const ledger = loadLedger();
  const next: LedgerSnapshot = {
    ...ledger,
    transactions: ledger.transactions.filter((t) => t.id !== id),
  };
  saveLedger(next);
  return next.transactions;
}

export function replaceTransactions(transactions: Transaction[]): void {
  const ledger = loadLedger();
  saveLedger({ ...ledger, transactions });
}
