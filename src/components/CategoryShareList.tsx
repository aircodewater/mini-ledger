import type { CategoryShare } from '@/utils/transactionQueries';
import { formatCny } from '@/utils/formatMoney';

interface CategoryShareListProps {
  title: string;
  emptyHint: string;
  shares: CategoryShare[];
  variant: 'expense' | 'income';
}

const barClass = {
  expense: 'bg-rose-500',
  income: 'bg-emerald-500',
} as const;

export function CategoryShareList({
  title,
  emptyHint,
  shares,
  variant,
}: CategoryShareListProps) {
  const bar = barClass[variant];

  return (
    <section className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100 dark:bg-slate-900 dark:ring-slate-800">
      <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">{title}</h2>
      {shares.length === 0 ? (
        <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">{emptyHint}</p>
      ) : (
        <ul className="mt-4 space-y-4">
          {shares.map((s) => (
            <li key={s.category}>
              <div className="flex items-baseline justify-between gap-2 text-sm">
                <span className="truncate font-medium text-slate-800 dark:text-slate-200">
                  {s.category}
                </span>
                <span className="shrink-0 tabular-nums text-slate-600 dark:text-slate-400">
                  {s.sharePercent.toFixed(1)}% · ¥{formatCny(s.amount)}
                </span>
              </div>
              <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                <div
                  className={`h-full rounded-full ${bar} transition-[width] duration-300`}
                  style={{ width: `${Math.min(100, s.sharePercent)}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
