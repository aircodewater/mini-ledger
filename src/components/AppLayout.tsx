import { NavLink, Outlet } from 'react-router-dom';
import { ThemeToggle } from '@/components/ThemeToggle';

type NavItem = { to: string; label: string; end?: boolean };

const navItems: NavItem[] = [
  { to: '/', label: '首页', end: true },
  { to: '/records', label: '记录' },
  { to: '/add', label: '记账' },
  { to: '/stats', label: '统计' },
];

export function AppLayout() {
  return (
    <div className="flex min-h-full flex-col pb-16">
      <div className="relative z-20 mx-auto flex w-full max-w-lg items-center justify-end px-4 pt-3">
        <ThemeToggle />
      </div>
      <main className="mx-auto w-full max-w-lg flex-1 px-4 py-4">
        <Outlet />
      </main>
      <nav
        className="fixed bottom-0 left-0 right-0 border-t border-slate-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80 dark:border-slate-800 dark:bg-slate-900/95 dark:supports-[backdrop-filter]:bg-slate-900/80"
        aria-label="主导航"
      >
        <ul className="mx-auto flex max-w-lg justify-around px-2 py-2 text-sm font-medium">
          {navItems.map(({ to, label, end = false }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={end}
                className={({ isActive }) =>
                  [
                    'block rounded-lg px-3 py-2 transition-colors',
                    isActive
                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100',
                  ].join(' ')
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
