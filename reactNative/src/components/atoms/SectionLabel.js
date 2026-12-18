import { StyleSheet, Text, View } from 'react-native';
import useThemeColors from '../../theme/useThemeColors.js';
import { spacing, typography } from '../../theme/tokens.js';

export default function SectionLabel({ children, centered = false }) {
  const colors = useThemeColors();

  return (
    <View style={styles.row}>
      {centered && <View style={[styles.rule, { backgroundColor: colors.line }]} />}
      <Text style={[styles.label, { color: colors.accent }]}>{children}</Text>
      <View style={[styles.rule, { backgroundColor: colors.line }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  label: {
    fontFamily: typography.fontFamily.bold,
    fontSize: typography.eyebrowSize,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  rule: {
    flex: 1,
    height: 1,
  },
});
