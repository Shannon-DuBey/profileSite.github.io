import { StyleSheet, Text, View } from 'react-native';
import useThemeColors from '../../theme/useThemeColors.js';
import { radius, spacing, typography } from '../../theme/tokens.js';

export default function TechChip({ children }) {
  const colors = useThemeColors();

  return (
    <View style={[styles.chip, { backgroundColor: colors.surfaceSecondary }]}>
      <Text style={[styles.text, { color: colors.muted }]}>{children}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
  },
  text: {
    fontFamily: typography.fontFamily.medium,
    fontSize: 13,
  },
});
