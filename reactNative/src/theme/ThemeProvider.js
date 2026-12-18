import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { Platform, useColorScheme } from 'react-native';
import { palette } from './tokens.js';

const ThemeContext = createContext(null);

export default function ThemeProvider({ children }) {
  const systemScheme = useColorScheme();
  const [themeOverride, setThemeOverride] = useState(null);
  const [webReady, setWebReady] = useState(Platform.OS !== 'web');
  const scheme = themeOverride ?? (
    webReady && systemScheme === 'dark' ? 'dark' : 'light'
  );

  useEffect(() => {
    if (Platform.OS !== 'web') return;
    setWebReady(true);

    try {
      const savedTheme = window.localStorage.getItem('theme');
      if (savedTheme === 'light' || savedTheme === 'dark') {
        setThemeOverride(savedTheme);
      }
    } catch (error) {
      console.warn('Unable to load the saved theme preference.', error);
    }
  }, []);

  useEffect(() => {
    if (Platform.OS !== 'web' || themeOverride === null) return;

    try {
      window.localStorage.setItem('theme', themeOverride);
    } catch (error) {
      console.warn('Unable to save the theme preference.', error);
    }
  }, [themeOverride]);

  const toggleTheme = useCallback(() => {
    setThemeOverride(current => (
      (current ?? (systemScheme === 'dark' ? 'dark' : 'light')) === 'dark'
        ? 'light'
        : 'dark'
    ));
  }, [systemScheme]);

  const value = useMemo(() => ({
    colors: palette[scheme],
    scheme,
    toggleTheme,
  }), [scheme, toggleTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider.');
  }
  return context;
}
