'use client';

import { Moon, Sun } from 'lucide-react';

// The initial theme is applied before paint by the inline script in app/layout.tsx,
// so the toggle only needs to flip the class and persist the choice. Both icons are
// rendered and swapped with CSS, which avoids a hydration flash of the wrong icon.
function toggleTheme() {
  const root = document.documentElement;
  const next = root.classList.contains('dark') ? 'light' : 'dark';

  root.classList.toggle('dark', next === 'dark');
  root.style.colorScheme = next;

  try {
    localStorage.setItem('theme', next);
  } catch {
    // Storage can be unavailable (e.g. private mode); the toggle still works for this visit.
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
