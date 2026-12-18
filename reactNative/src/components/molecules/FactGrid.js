import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import useThemeColors from '../../theme/useThemeColors.js';
import { layout, spacing, typography } from '../../theme/tokens.js';

export default function FactGrid({ items, columns = 4 }) {
  const { width } = useWindowDimensions();
  const colors = useThemeColors();
  const narrow = width <= layout.breakpoints.mobile;
  const itemWidth = narrow ? '100%' : `${100 / columns - 2}%`;

  return (
    <View style={styles.grid}>
      {items.map(item => (
        <View
          key={item.title}
          style={[
            styles.fact,
            {
              backgroundColor: columns === 2 ? colors.surface : 'transparent',
              borderColor: colors.line,
              borderLeftColor: colors.accent,
              width: itemWidth,
            },
            columns === 2 && styles.tile,
          ]}
        >
          <Text style={[styles.title, { color: colors.accent }]}>{item.title}</Text>
          <Text style={[styles.subtitle, { color: colors.muted }]}>{item.sub}</Text>
          {item.meta && (
            <Text style={[styles.meta, { color: colors.subtle }]}>{item.meta}</Text>
          )}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
    marginTop: spacing.lg,
  },
  fact: {
    gap: spacing.xxs,
    paddingVertical: spacing.xs,
  },
  tile: {
    borderLeftWidth: 3,
    borderRadius: 10,
    borderWidth: 1,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
  },
  title: {
    fontFamily: typography.fontFamily.semiBold,
    fontSize: 16,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 21,
  },
  meta: {
    fontSize: 13,
  },
});
