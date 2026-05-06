# 轻记账（mini-ledger）

轻量级个人记账 Web 应用：快速记录收支、按日查看流水、按月查看汇总与分类占比。数据保存在浏览器 **LocalStorage**，无需后端。

## 技术栈

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite 6](https://vitejs.dev/)
- [Tailwind CSS 3](https://tailwindcss.com/)
- [React Router 7](https://reactrouter.com/)
- [date-fns](https://date-fns.org/)

## 环境要求

- [Node.js](https://nodejs.org/) 20+（推荐 LTS）

## 本地开发

```bash
npm install
npm run dev
```

浏览器访问终端中提示的本地地址（一般为 `http://localhost:5173`）。

### 终端提示「无法将 npm 项识别为…」

说明当前 PowerShell **PATH 里没有 Node.js**。可以任选其一：

1. **关掉 Cursor / 终端窗口再开一个新的**（安装 Node 后有时要重开才会刷新 PATH）。
2. 在项目根目录用 PowerShell 执行（会自动尝试补上 Node 路径）：
   ```powershell
   cd d:\xproject\mini
   .\dev.ps1
   ```
   若提示「无法加载，因为在此系统上禁止运行脚本」，可先执行：
   `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`（仅本用户），或改用：
   `powershell -ExecutionPolicy Bypass -File .\dev.ps1`
3. 在 PowerShell 里临时加入路径后再执行：
   ```powershell
   $env:Path = "$env:Path;C:\Program Files\nodejs"
   cd d:\xproject\mini
   npm run dev
   ```
4. **双击项目根目录的 `dev.cmd`**：会自动尝试把 `C:\Program Files\nodejs` 加入 PATH 并执行 `npm run dev`。
5. 直接使用 npm 的 cmd 包装（不依赖 PATH）：
   ```powershell
   cd d:\xproject\mini
   & "C:\Program Files\nodejs\npm.cmd" run dev
   ```

### 浏览器里一片空白

本项目是 **Vite 工程**，必须通过开发服务器访问，**不要**用资源管理器直接双击打开 `index.html`（那样不会编译 TS，脚本无法加载，会白屏）。

正确做法：先在本机成功执行 `npm run dev`，再在浏览器打开 **`http://localhost:5173`**。  
若已执行 `npm run build`，可用 `npm run preview` 再打开终端里给出的地址。

## 构建与预览

```bash
npm run build
npm run preview
```

## 常用脚本

| 命令 | 说明 |
|------|------|
| `npm run dev` | 启动开发服务器 |
| `npm run build` | 类型检查并产出生产构建（`dist/`） |
| `npm run preview` | 本地预览生产构建 |
| `npm run lint` | 运行 ESLint |
| `npm run format` | 使用 Prettier 格式化 |

## 数据说明

- 账本与自定义分类保存在当前域下的 LocalStorage（键名见 `src/utils/storage.ts`）。
- 清除站点数据或更换浏览器将导致本地数据丢失；重要数据请自行做好导出/备份（导出功能可在后续版本增加）。

## 项目结构（节选）

```
src/
  components/    # UI 组件
  pages/         # 页面
  hooks/         # useTransactions 等
  utils/         # 存储、格式化、按月查询
  types/         # Transaction、LedgerSnapshot
  constants/     # 预设分类等
```

## 部署（可选）

技术方案中计划使用 [Vercel](https://vercel.com/)：连接 GitHub 仓库后，将框架选为 Vite，构建命令 `npm run build`，输出目录 `dist` 即可。

---

## 推送到 GitHub 需要准备什么？

1. **GitHub 账号**  
   在 [github.com](https://github.com) 注册并登录。

2. **新建远程仓库**  
   在 GitHub 上 **New repository**，填仓库名（例如 `mini-ledger`），可见性选 Public 或 Private，**不要**勾选「Initialize with README」（本地已有提交时可避免冲突）。

3. **本机已安装 Git**  
   终端能执行 `git --version`。

4. **与 GitHub 通信的方式（二选一）**  
   - **HTTPS**：推送时用户名一般为你的 GitHub 用户名，密码处使用 **Personal Access Token（PAT）**（Settings → Developer settings → Personal access tokens），需勾选 `repo` 权限。  
   - **SSH**：在 GitHub 添加本机 **SSH 公钥**（Settings → SSH and GPG keys），远程地址使用 `git@github.com:用户名/仓库名.git`。

5. **关联远程并推送**（把下面 URL 换成你的仓库地址）

   **HTTPS 示例：**

   ```bash
   cd d:\xproject\mini
   git remote add origin https://github.com/你的用户名/你的仓库名.git
   git branch -M main
   git push -u origin main
   ```

   **SSH 示例：**

   ```bash
   cd d:\xproject\mini
   git remote add origin git@github.com:你的用户名/你的仓库名.git
   git branch -M main
   git push -u origin main
   ```

若已添加过 `origin`，只需执行 `git push -u origin main`。之后日常保存：`git add -A`、`git commit -m "说明"`、`git push`。

## 许可证

私有项目或未选择许可证时，可删除本节或自行补充 `LICENSE` 文件。
