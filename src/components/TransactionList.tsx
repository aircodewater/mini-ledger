import { format, parseISO } from 'date-fns';
import { zhCN } from 'date-fns/locale';
import type { Transaction, TransactionType } from '@/types/transaction';
import { formatCny } from '@/utils/formatMoney';

export type TransactionFilter = 'all' | TransactionType;

function groupByDateDescending(transactions: Transaction[]): { date: string; items: Transaction[] }[] {
  const groups: { date: string; items: Transaction[] }[] = [];
  for (const t of transactions) {
    const last = groups[groups.length - 1];
    if (last && last.date === t.date) {
      last.items.push(t);
    } else {
      groups.push({ date: t.date, items: [t] });
    }
  }
  return groups;
}

function formatSectionTitle(isoDate: string): string {
  try {
    return format(parseISO(isoDate), 'yyyy年M月d日 EEEE', { locale: zhCN });
  } catch {
    return isoDate;
  }
}

interface TransactionListProps {
  transactions: Transaction[];
  filter: TransactionFilter;
  onFilterChange: (f: TransactionFilter) => void;
  onDelete: (id: string) => void;
}

const FILTER_OPTIONS: { value: TransactionFilter; label: string }[] = [
  { value: 'all', label: '全部' },
  { value: 'expense', label: '支出' },
  { value: 'income', label: '收入' },
];

export function TransactionList({
  transactions,
  filter,
  onFilterChange,
  onDelete,
}: TransactionListProps) {
  const visible =
    filter === 'all' ? transactions : transactions.filter((t) => t.type === filter);
  const groups = groupByDateDescending(visible);

  const handleDelete = (t: Transaction) => {
    const ok = window.confirm('确定要删除这条记录吗？此操作不可恢复。');
    if (ok) onDelete(t.id);
  };

  return (
    <div className="space-y-4">
      <div
        className="flex rounded-xl bg-slate-100/80 p-1 dark:bg-slate-800/80"
        role="tablist"
        aria-label="记录类型筛选"
      >
        {FILTER_OPTIONS.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            role="tab"
            aria-selected={filter === value}
            onClick={() => onFilterChange(value)}
            className={[
              'flex-1 rounded-lg px-3 py-2 text-sm font-medium transition',
              filter === value
                ? 'bg-white text-slate-900 shadow-sm ring-1 ring-slate-200/80 dark:bg-slate-900 dark:text-slate-100 dark:ring-slate-700/80'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100',
            ].join(' ')}
          >
            {label}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-200 bg-white px-6 py-12 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400">
          {transactions.length === 0
            ? '暂无记录，去「记账」添加一条吧。'
            : '当前筛选下没有记录。'}
        </div>
      ) : (
        <ul className="space-y-6">
          {groups.map(({ date, items }) => (
            <li key={date}>
              <h2 className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-400 dark:text-slate-500">
                {formatSectionTitle(date)}
              </h2>
              <ul className="divide-y divide-slate-100 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-100 dark:divide-slate-800 dark:bg-slate-900 dark:ring-slate-800">
                {items.map((t) => (
                  <li
                    key={t.id}
                    className="flex items-start gap-3 px-4 py-3 first:pt-3.5 last:pb-3.5"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-medium text-slate-900 dark:text-slate-100">
                          {t.category}
                        </span>
                        <span
                          className={[
                            'rounded-md px-1.5 py-0.5 text-xs font-medium',
                            t.type === 'income'
                              ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                              : 'bg-rose-50 text-rose-700 dark:bg-rose-950 dark:text-rose-300',
                          ].join(' ')}
                        >
                          {t.type === 'income' ? '收入' : '支出'}
                        </span>
                      </div>
                      {t.note ? (
                        <p className="mt-1 line-clamp-2 text-sm text-slate-500 dark:text-slate-400">
                          {t.note}
                        </p>
                      ) : null}
                    </div>
                    <div className="flex shrink-0 flex-col items-end gap-2">
                      <p
                        className={[
                          'text-base font-semibold tabular-nums',
                          t.type === 'income'
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : 'text-rose-600 dark:text-rose-400',
                        ].join(' ')}
                      >
                        {t.type === 'income' ? '+' : '−'}¥{formatCny(t.amount)}
                      </p>
                      <button
                        type="button"
                        onClick={() => handleDelete(t)}
                        className="text-xs font-medium text-slate-400 underline-offset-2 hover:text-rose-600 hover:underline dark:text-slate-500 dark:hover:text-rose-400"
                        aria-label={`删除${t.category}记录`}
                      >
                        删除
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
