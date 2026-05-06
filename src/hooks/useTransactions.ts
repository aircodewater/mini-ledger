import { useCallback, useMemo, useState } from 'react';
import type { LedgerSnapshot } from '@/types/ledger';
import type { Transaction } from '@/types/transaction';
import {
  appendTransaction,
  loadLedger,
  removeTransaction as removeStoredTransaction,
  replaceTransactions,
  sortTransactionsByDateDesc,
} from '@/utils/transactions';

export type NewTransaction = Omit<Transaction, 'id'>;

export function useTransactions() {
  const [revision, setRevision] = useState(0);

  const ledger = useMemo((): LedgerSnapshot => {
    void revision;
    return loadLedger();
  }, [revision]);

  const transactions = useMemo(
    () => sortTransactionsByDateDesc(ledger.transactions),
    [ledger.transactions],
  );

  const bump = useCallback(() => setRevision((n) => n + 1), []);

  const setAll = useCallback(
    (next: Transaction[]) => {
      replaceTransactions(next);
      bump();
    },
    [bump],
  );

  const addTransaction = useCallback(
    (input: NewTransaction) => {
      const created: Transaction = {
        ...input,
        id: crypto.randomUUID(),
      };
      appendTransaction(created);
      bump();
      return created;
    },
    [bump],
  );

  const removeTransaction = useCallback(
    (id: string) => {
      removeStoredTransaction(id);
      bump();
    },
    [bump],
  );

  const refresh = useCallback(() => bump(), [bump]);

  return {
    ledger,
    transactions,
    customCategories: ledger.customCategories,
    setAll,
    addTransaction,
    removeTransaction,
    refresh,
  };
}
