import { addMonths, format, isAfter, parse, startOfMonth } from 'date-fns';
import { zhCN } from 'date-fns/locale';

export interface MonthSelectorProps {
  /** `yyyy-MM` */
  value: string;
  onChange: (yearMonth: string) => void;
}

function parseYearMonth(ym: string): Date {
  return parse(`${ym}-01`, 'yyyy-MM-dd', new Date());
}

function isStrictlyBeforeCurrentMonth(d: Date): boolean {
  return isAfter(startOfMonth(new Date()), startOfMonth(d));
}

export function MonthSelector({ value, onChange }: MonthSelectorProps) {
  const current = parseYearMonth(value);
  const label = format(current, 'yyyy年M月', { locale: zhCN });
  const canGoNext = isStrictlyBeforeCurrentMonth(current);

  return (
    <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-between">
      <div className="flex items-center gap-1 rounded-xl bg-slate-100/90 p-1 ring-1 ring-slate-200/80 dark:bg-slate-800/90 dark:ring-slate-700/80">
        <button
          type="button"
          onClick={() => onChange(format(addMonths(current, -1), 'yyyy-MM'))}
          className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-white dark:text-slate-300 dark:hover:bg-slate-700"
          aria-label="上一个月"
        >
          ‹
        </button>
        <span className="min-w-[7.5rem] text-center text-sm font-semibold text-slate-900 dark:text-slate-100">
          {label}
        </span>
        <button
          type="button"
          onClick={() => onChange(format(addMonths(current, 1), 'yyyy-MM'))}
          disabled={!canGoNext}
          className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-40 dark:text-slate-300 dark:hover:bg-slate-700"
          aria-label="下一个月"
        >
          ›
        </button>
      </div>
      <label className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
        <span className="sr-only">选择月份</span>
        <input
          type="month"
          value={value}
          max={format(new Date(), 'yyyy-MM')}
          onChange={(e) => {
            const v = e.target.value;
            if (v) onChange(v);
          }}
          className="rounded-lg border-0 bg-white px-3 py-2 text-slate-900 ring-1 ring-slate-200 focus:ring-2 focus:ring-emerald-500 dark:bg-slate-900 dark:text-slate-100 dark:ring-slate-700"
        />
      </label>
    </div>
  );
}
