import { useTheme } from './ThemeProvider.js';

export default function useThemeColors() {
  return useTheme().colors;
}
