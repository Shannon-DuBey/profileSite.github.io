import { Pressable, StyleSheet, Text } from 'react-native';
import { nav } from '../../data/site.js';
import { radius, typography } from '../../theme/tokens.js';
import useThemeColors from '../../theme/useThemeColors.js';
import { useTheme } from '../../theme/ThemeProvider.js';

export default function ThemeToggleButton({ size = 40 }) {
  const colors = useThemeColors();
  const { scheme, toggleTheme } = useTheme();
  const themeLabel = scheme === 'dark' ? nav.switchToLight : nav.switchToDark;

  return (
    <Pressable
      accessibilityLabel={themeLabel}
      accessibilityRole="button"
      onPress={toggleTheme}
      style={({ hovered, pressed }) => [
        styles.button,
        {
          backgroundColor: colors.surface,
          borderColor: hovered ? colors.accent : colors.line,
          height: size,
          opacity: pressed ? 0.75 : 1,
          width: size,
        },
      ]}
    >
      {({ hovered }) => (
        <Text style={[styles.icon, { color: hovered ? colors.accent : colors.text }]}>
          {scheme === 'dark' ? '☾' : '☼'}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    borderRadius: radius.small,
    borderWidth: 1,
    cursor: 'pointer',
    flexShrink: 0,
    justifyContent: 'center',
    padding: 0,
  },
  icon: {
    fontSize: 17,
    lineHeight: 20,
  },
});
