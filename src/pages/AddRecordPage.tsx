import { useNavigate } from 'react-router-dom';
import { AddTransaction } from '@/components/AddTransaction';
import { useTransactions } from '@/hooks/useTransactions';

export function AddRecordPage() {
  const navigate = useNavigate();
  const { addTransaction, customCategories } = useTransactions();

  return (
    <div className="space-y-4">
      <header>
        <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-100">添加记录</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          填写后保存到本地，可随时在「记录」中查看
        </p>
      </header>
      <AddTransaction
        customExpenseCategories={customCategories.expense}
        customIncomeCategories={customCategories.income}
        onSubmit={addTransaction}
        onSuccess={() => navigate('/records')}
      />
    </div>
  );
}
