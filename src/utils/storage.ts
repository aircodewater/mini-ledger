/**
 * LocalStorage 键名集中管理。
 * PRD 提到「本地数据加密存储」：当前仍为明文 JSON（与 TECH_DESIGN 一致），后续可在此接入 Web Crypto + 用户口令派生密钥。
 */

/** 当前账本快照（含交易与用户自定义分类） */
export const LEDGER_STORAGE_KEY = 'mini-ledger:data:v2';

/**
 * 旧版仅存储 `Transaction[]` 的键，启动时自动迁移至 {@link LEDGER_STORAGE_KEY} 后删除。
 * @deprecated 仅迁移逻辑读取
 */
export const LEGACY_TRANSACTIONS_STORAGE_KEY = 'mini-ledger:transactions:v1';
