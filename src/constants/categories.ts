import type { TransactionType } from '@/types/transaction';

/** 支出预设分类（PRD：餐饮、交通、购物等） */
export const PRESET_EXPENSE_CATEGORIES = [
  '餐饮',
  '交通',
  '购物',
  '娱乐',
  '医疗',
  '教育',
  '住房',
  '通讯',
  '其他',
] as const;

/** 收入常用预设分类 */
export const PRESET_INCOME_CATEGORIES = ['工资', '奖金', '兼职', '理财', '其他'] as const;

export function isPresetCategory(type: TransactionType, category: string): boolean {
  if (type === 'income') {
    return (PRESET_INCOME_CATEGORIES as readonly string[]).includes(category);
  }
  return (PRESET_EXPENSE_CATEGORIES as readonly string[]).includes(category);
}

/** 预设 + 用户自定义，预设顺序不变，自定义按拼音序排在后面 */
export function mergeCategoryOptions(
  type: TransactionType,
  custom: readonly string[],
): string[] {
  const base: string[] =
    type === 'income' ? [...PRESET_INCOME_CATEGORIES] : [...PRESET_EXPENSE_CATEGORIES];
  const presetSet = new Set<string>(base);
  const extra = [...custom]
    .map((c) => c.trim())
    .filter(Boolean)
    .filter((c) => !presetSet.has(c))
    .sort((a, b) => a.localeCompare(b, 'zh-Hans'));
  return [...base, ...extra];
}
