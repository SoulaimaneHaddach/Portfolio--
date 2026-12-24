'use client';

import { Moon, Sun } from 'lucide-react';

function toggleTheme() {
  const root = document.documentElement;
  const next = root.classList.contains('dark') ? 'light' : 'dark';

  root.classList.toggle('dark', next === 'dark');
  root.style.colorScheme = next;

  try {
    localStorage.setItem('theme', next);
  } catch {
  }
}

export default function ThemeToggle() {
  return (
    <button type="button" onClick={toggleTheme} className="icon-button" aria-label="Toggle color theme">
      <Moon className="h-5 w-5 dark:hidden" aria-hidden="true" />
      <Sun className="hidden h-5 w-5 text-amber-400 dark:block" aria-hidden="true" />
    </button>
  );
}
