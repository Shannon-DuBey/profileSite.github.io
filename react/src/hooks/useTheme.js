import { useCallback, useState } from 'react';

// Light "cream" <-> dark "tokyo-night", persisted in localStorage.
// The initial value is set before first paint by the inline script in index.html.
export default function useTheme() {
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark');
  const toggle = useCallback(() => {
    const next = !dark;
    if (next) document.documentElement.dataset.theme = 'dark';
    else delete document.documentElement.dataset.theme;
    try { localStorage.setItem('theme', next ? 'dark' : 'light'); } catch { /* storage unavailable */ }
    setDark(next);
  }, [dark]);
  return [dark, toggle];
}
