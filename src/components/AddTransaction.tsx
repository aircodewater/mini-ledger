import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import { format } from 'date-fns';
import { mergeCategoryOptions } from '@/constants/categories';
import type { Transaction, TransactionType } from '@/types/transaction';

const CUSTOM_VALUE = '__custom__';

export type AddTransactionInput = Omit<Transaction, 'id'>;

export interface AddTransactionProps {
  onSubmit: (transaction: AddTransactionInput) => void;
  /** 提交成功并清空表单后调用，例如跳转列表 */
  onSuccess?: () => void;
  /** 存储层维护的支出自定义分类 */
  customExpenseCategories?: readonly string[];
  /** 存储层维护的收入自定义分类 */
  customIncomeCategories?: readonly string[];
}

function defaultDateString() {
  return format(new Date(), 'yyyy-MM-dd');
}

export function AddTransaction({
  onSubmit,
  onSuccess,
  customExpenseCategories = [],
  customIncomeCategories = [],
}: AddTransactionProps) {
  const [amount, setAmount] = useState('');
  const [type, setType] = useState<TransactionType>('expense');
  const [categorySelect, setCategorySelect] = useState<string>(() =>
    mergeCategoryOptions('expense', [])[0]!,
  );
  const [customCategory, setCustomCategory] = useState('');
  const [note, setNote] = useState('');
  const [date, setDate] = useState(defaultDateString);
  const [error, setError] = useState<string | null>(null);

  const categoryOptions = useMemo(
    () =>
      mergeCategoryOptions(
        type,
        type === 'income' ? customIncomeCategories : customExpenseCategories,
      ),
    [type, customExpenseCategories, customIncomeCategories],
  );

  const resetCategoryForType = useCallback(
    (nextType: TransactionType) => {
      const list = mergeCategoryOptions(
        nextType,
        nextType === 'income' ? customIncomeCategories : customExpenseCategories,
      );
      setCategorySelect(list[0]!);
      setCustomCategory('');
    },
    [customExpenseCategories, customIncomeCategories],
  );

  useEffect(() => {
    if (categorySelect === CUSTOM_VALUE) return;
    if (!categoryOptions.includes(categorySelect)) {
      setCategorySelect(categoryOptions[0]!);
    }
  }, [categoryOptions, categorySelect]);

  const handleTypeChange = (next: TransactionType) => {
    setType(next);
    resetCategoryForType(next);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedAmount = amount.trim();
    if (!trimmedAmount) {
      setError('请输入金额');
      return;
    }

    const parsed = Number.parseFloat(trimmedAmount);
    if (Number.isNaN(parsed) || parsed <= 0) {
      setError('金额需为大于 0 的数字');
      return;
    }

    const category =
      categorySelect === CUSTOM_VALUE ? customCategory.trim() : categorySelect;
    if (!category) {
      setError('请选择或填写分类');
      return;
    }

    onSubmit({
      amount: Math.round(parsed * 100) / 100,
      type,
      category,
      note: note.trim(),
      date,
    });

    setAmount('');
    setNote('');
    setDate(defaultDateString());
    resetCategoryForType(type);
    onSuccess?.();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100 dark:bg-slate-900 dark:ring-slate-800"
    >
      <div>
        <label
          htmlFor="tx-amount"
          className="block text-sm font-medium text-slate-700 dark:text-slate-300"
        >
          金额
        </label>
        <div className="mt-1 flex rounded-lg ring-1 ring-inset ring-slate-200 focus-within:ring-2 focus-within:ring-emerald-500 dark:ring-slate-600">
          <span className="flex items-center pl-3 text-slate-500 dark:text-slate-400">¥</span>
          <input
            id="tx-amount"
            name="amount"
            type="text"
            inputMode="decimal"
            autoComplete="off"
            placeholder="0.00"
            value={amount}
            onChange={(ev) => setAmount(ev.target.value)}
            className="block w-full min-w-0 border-0 bg-transparent py-2 pr-3 text-slate-900 placeholder:text-slate-400 focus:ring-0 dark:text-slate-100 dark:placeholder:text-slate-500"
          />
        </div>
      </div>

      <fieldset>
        <legend className="text-sm font-medium text-slate-700 dark:text-slate-300">类型</legend>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {(
            [
              { value: 'expense' as const, label: '支出' },
              { value: 'income' as const, label: '收入' },
            ] as const
          ).map((opt) => (
            <label
              key={opt.value}
              className={[
                'flex cursor-pointer items-center justify-center rounded-lg border px-3 py-2 text-sm font-medium transition',
                type === opt.value
                  ? opt.value === 'income'
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-800 dark:border-emerald-600 dark:bg-emerald-950 dark:text-emerald-300'
                    : 'border-rose-500 bg-rose-50 text-rose-800 dark:border-rose-600 dark:bg-rose-950 dark:text-rose-300'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-400 dark:hover:border-slate-500',
              ].join(' ')}
            >
              <input
                type="radio"
                name="type"
                value={opt.value}
                checked={type === opt.value}
                onChange={() => handleTypeChange(opt.value)}
                className="sr-only"
              />
              {opt.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label
          htmlFor="tx-category"
          className="block text-sm font-medium text-slate-700 dark:text-slate-300"
        >
          分类
        </label>
        <select
          id="tx-category"
          name="category"
          value={categorySelect}
          onChange={(ev) => setCategorySelect(ev.target.value)}
          className="mt-1 block w-full rounded-lg border-0 bg-white py-2 pl-3 pr-10 text-slate-900 ring-1 ring-inset ring-slate-200 focus:ring-2 focus:ring-emerald-500 dark:bg-slate-900 dark:text-slate-100 dark:ring-slate-600"
        >
          {categoryOptions.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
          <option value={CUSTOM_VALUE}>自定义</option>
        </select>
        {categorySelect === CUSTOM_VALUE && (
          <input
            type="text"
            name="customCategory"
            placeholder="输入自定义分类"
            value={customCategory}
            onChange={(ev) => setCustomCategory(ev.target.value)}
            className="mt-2 block w-full rounded-lg border-0 bg-white px-3 py-2 text-slate-900 ring-1 ring-inset ring-slate-200 placeholder:text-slate-400 focus:ring-2 focus:ring-emerald-500 dark:bg-slate-900 dark:text-slate-100 dark:ring-slate-600 dark:placeholder:text-slate-500"
          />
        )}
      </div>

      <div>
        <label
          htmlFor="tx-date"
          className="block text-sm font-medium text-slate-700 dark:text-slate-300"
        >
          日期
        </label>
        <input
          id="tx-date"
          name="date"
          type="date"
          value={date}
          onChange={(ev) => setDate(ev.target.value)}
          className="mt-1 block w-full rounded-lg border-0 bg-white px-3 py-2 text-slate-900 ring-1 ring-inset ring-slate-200 focus:ring-2 focus:ring-emerald-500 dark:bg-slate-900 dark:text-slate-100 dark:ring-slate-600"
        />
      </div>

      <div>
        <label
          htmlFor="tx-note"
          className="block text-sm font-medium text-slate-700 dark:text-slate-300"
        >
          备注 <span className="font-normal text-slate-400 dark:text-slate-500">（可选）</span>
        </label>
        <textarea
          id="tx-note"
          name="note"
          rows={3}
          placeholder="补充说明"
          value={note}
          onChange={(ev) => setNote(ev.target.value)}
          className="mt-1 block w-full resize-y rounded-lg border-0 bg-white px-3 py-2 text-slate-900 ring-1 ring-inset ring-slate-200 placeholder:text-slate-400 focus:ring-2 focus:ring-emerald-500 dark:bg-slate-900 dark:text-slate-100 dark:ring-slate-600 dark:placeholder:text-slate-500"
        />
      </div>

      {error && (
        <p className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700 ring-1 ring-rose-100 dark:bg-rose-950/50 dark:text-rose-300 dark:ring-rose-900">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="w-full rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
      >
        保存记录
      </button>
    </form>
  );
}
