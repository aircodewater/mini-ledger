import { useState } from 'react';
import { Link } from 'react-router-dom';
import { TransactionList, type TransactionFilter } from '@/components/TransactionList';
import { useTransactions } from '@/hooks/useTransactions';

export function RecordsPage() {
  const { transactions, removeTransaction } = useTransactions();
  const [filter, setFilter] = useState<TransactionFilter>('all');

  return (
    <div className="space-y-4">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-100">记录列表</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            按日期倒序；共 {transactions.length} 条
          </p>
        </div>
        <Link
          to="/add"
          className="inline-flex items-center justify-center rounded-lg bg-emerald-600 px-3 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-emerald-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
        >
          记一笔
        </Link>
      </header>

      <TransactionList
        transactions={transactions}
        filter={filter}
        onFilterChange={setFilter}
        onDelete={removeTransaction}
      />
    </div>
  );
}
