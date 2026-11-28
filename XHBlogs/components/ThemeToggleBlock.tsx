"use client";

import { Moon, Sun } from 'lucide-react';
import { useTheme } from './ThemeProvider';

export default function ThemeToggleBlock() {
  const { isDark, toggleTheme } = useTheme();
  const label = isDark ? '切换到浅色模式' : '切换到深色模式';

  return (
    <button type="button" aria-label={label} title={label} onClick={toggleTheme} className="grid size-11 place-items-center rounded-full border border-slate-700/20 bg-white/65 text-slate-800 transition-colors hover:bg-white dark:border-white/20 dark:bg-white/10 dark:text-white dark:hover:bg-white/20">
      {isDark ? <Sun aria-hidden="true" size={19} /> : <Moon aria-hidden="true" size={19} />}
    </button>
  );
}
