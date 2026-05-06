/** 与 `index.html` 内联脚本中的 localStorage 键保持一致 */
export const THEME_STORAGE_KEY = 'mini-ledger:theme';

export type ThemeMode = 'light' | 'dark';

/** 与 ThemeToggle 中 dispatch 的事件名一致，用于同页内多实例同步 */
export const THEME_CHANGE_EVENT = 'mini-ledger:theme-change';
