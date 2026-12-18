import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { fontAssets } from '../theme/fonts.js';
import ThemeProvider from '../theme/ThemeProvider.js';

export default function RootLayout() {
  // Keep static-rendered content visible while the bundled fonts hydrate.
  const [, fontError] = useFonts(fontAssets);
  if (fontError) throw fontError;

  return (
    <ThemeProvider>
      <Stack screenOptions={{ headerShown: false }} />
    </ThemeProvider>
  );
}
