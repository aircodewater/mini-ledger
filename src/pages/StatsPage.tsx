import { useMemo, useState } from 'react';
import { format } from 'date-fns';
import { CategoryShareList } from '@/components/CategoryShareList';
import { MonthSelector } from '@/components/MonthSelector';
import { useTransactions } from '@/hooks/useTransactions';
import { formatCny } from '@/utils/formatMoney';
import {
  categorySharesForType,
  computeTotals,
  filterTransactionsInMonth,
} from '@/utils/transactionQueries';

export function StatsPage() {
  const { transactions } = useTransactions();
  const [yearMonth, setYearMonth] = useState(() => format(new Date(), 'yyyy-MM'));

  const inMonth = useMemo(
    () => filterTransactionsInMonth(transactions, yearMonth),
    [transactions, yearMonth],
  );

  const totals = useMemo(() => computeTotals(inMonth), [inMonth]);
  const expenseShares = useMemo(() => categorySharesForType(inMonth, 'expense'), [inMonth]);
  const incomeShares = useMemo(() => categorySharesForType(inMonth, 'income'), [inMonth]);

  return (
    <div className="space-y-5">
      <header>
        <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-100">统计</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          按月查看收支汇总与分类占比
        </p>
      </header>

      <MonthSelector value={yearMonth} onChange={setYearMonth} />

      <section className="grid grid-cols-3 gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100 dark:bg-slate-900 dark:ring-slate-800">
        <div>
          <p className="text-xs text-slate-500 dark:text-slate-400">总收入</p>
          <p className="mt-1 font-semibold tabular-nums text-emerald-600">
            ¥{formatCny(totals.income)}
          </p>
        </div>
        <div>
          <p className="text-xs text-slate-500 dark:text-slate-400">总支出</p>
          <p className="mt-1 font-semibold tabular-nums text-rose-600">
            ¥{formatCny(totals.expense)}
          </p>
        </div>
        <div>
          <p className="text-xs text-slate-500 dark:text-slate-400">结余</p>
          <p
            className={[
              'mt-1 font-semibold tabular-nums',
              totals.balance >= 0
                ? 'text-slate-900 dark:text-slate-100'
                : 'text-rose-700 dark:text-rose-400',
            ].join(' ')}
          >
            ¥{formatCny(totals.balance)}
          </p>
        </div>
      </section>

      <CategoryShareList
        title="支出分类占比"
        emptyHint="本月暂无支出记录。"
        shares={expenseShares}
        variant="expense"
      />

      <CategoryShareList
        title="收入分类占比"
        emptyHint="本月暂无收入记录。"
        shares={incomeShares}
        variant="income"
      />
    </div>
  );
}
