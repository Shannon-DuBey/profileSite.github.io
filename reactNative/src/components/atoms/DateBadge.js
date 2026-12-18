import { StyleSheet, Text, View } from 'react-native';
import useThemeColors from '../../theme/useThemeColors.js';
import { radius, spacing, typography } from '../../theme/tokens.js';

export default function DateBadge({ children }) {
  const colors = useThemeColors();

  return (
    <View style={[styles.badge, { backgroundColor: colors.accentSoft }]}>
      <Text style={[styles.text, { color: colors.accent }]}>{children}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
  },
  text: {
    fontFamily: typography.fontFamily.semiBold,
    fontSize: 13,
  },
});
