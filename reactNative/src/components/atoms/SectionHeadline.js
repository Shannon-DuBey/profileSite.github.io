import { StyleSheet, Text as NativeText } from 'react-native';
import useThemeColors from '../../theme/useThemeColors.js';
import { spacing, typography } from '../../theme/tokens.js';

export default function SectionHeadline({ children, style }) {
  const colors = useThemeColors();

  return (
    <NativeText
      accessibilityRole="header"
      accessibilityLevel={2}
      style={[styles.headline, { color: colors.heading }, style]}
    >
      {children}
    </NativeText>
  );
}

const styles = StyleSheet.create({
  headline: {
    fontFamily: typography.fontFamily.bold,
    fontSize: 38,
    lineHeight: 46,
    marginBottom: spacing.xxl,
  },
});
