import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import useThemeColors from '../../theme/useThemeColors.js';
import { layout, spacing, typography } from '../../theme/tokens.js';
import SurfaceCard from './SurfaceCard.js';

export default function StatCard({ title, items }) {
  const { width } = useWindowDimensions();
  const colors = useThemeColors();
  const mobile = width <= layout.breakpoints.mobile;

  return (
    <SurfaceCard>
      <Text accessibilityRole="header" accessibilityLevel={3} style={[styles.title, { color: colors.heading }]}>
        {title}
      </Text>
      <View style={styles.stats}>
        {items.map(item => (
          <View key={item.label} style={[styles.stat, { width: mobile ? '46%' : '15%' }]}>
            <Text style={[styles.value, { color: colors.accent }]}>{item.value}</Text>
            <Text style={[styles.label, { color: colors.muted }]}>{item.label}</Text>
          </View>
        ))}
      </View>
    </SurfaceCard>
  );
}

const styles = StyleSheet.create({
  title: {
    fontFamily: typography.fontFamily.bold,
    fontSize: 22,
  },
  stats: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.lg,
    marginTop: spacing.lg,
  },
  stat: {
    gap: spacing.xxs,
  },
  value: {
    fontFamily: typography.fontFamily.bold,
    fontSize: 36,
    lineHeight: 40,
  },
  label: {
    fontSize: 14,
    lineHeight: 21,
  },
});
