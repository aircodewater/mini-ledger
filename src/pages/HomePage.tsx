import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import { zhCN } from 'date-fns/locale';
import { useTransactions } from '@/hooks/useTransactions';
import { formatCny } from '@/utils/formatMoney';
import { computeTotals, filterTransactionsInMonth } from '@/utils/transactionQueries';

export function HomePage() {
  const { transactions } = useTransactions();
  const yearMonth = format(new Date(), 'yyyy-MM');
  const monthLabel = format(new Date(), 'yyyy年M月', { locale: zhCN });

  const monthTotals = useMemo(() => {
    const inMonth = filterTransactionsInMonth(transactions, yearMonth);
    return computeTotals(inMonth);
  }, [transactions, yearMonth]);

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
          轻记账
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{monthLabel}概览</p>
      </header>

      <section className="grid grid-cols-3 gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100 dark:bg-slate-900 dark:ring-slate-800">
        <div>
          <p className="text-xs text-slate-500 dark:text-slate-400">总收入</p>
          <p className="mt-1 font-semibold tabular-nums text-emerald-600">
            ¥{formatCny(monthTotals.income)}
          </p>
        </div>
        <div>
          <p className="text-xs text-slate-500 dark:text-slate-400">总支出</p>
          <p className="mt-1 font-semibold tabular-nums text-rose-600">
            ¥{formatCny(monthTotals.expense)}
          </p>
        </div>
        <div>
          <p className="text-xs text-slate-500 dark:text-slate-400">结余</p>
          <p
            className={[
              'mt-1 font-semibold tabular-nums',
              monthTotals.balance >= 0
                ? 'text-slate-900 dark:text-slate-100'
                : 'text-rose-700 dark:text-rose-400',
            ].join(' ')}
          >
            ¥{formatCny(monthTotals.balance)}
          </p>
        </div>
      </section>

      <Link
        to="/add"
        className="flex w-full items-center justify-center rounded-xl bg-emerald-600 px-4 py-3 text-center text-sm font-medium text-white shadow-sm transition hover:bg-emerald-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
      >
        添加记录
      </Link>
    </div>
  );
}
