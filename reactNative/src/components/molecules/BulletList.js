import { StyleSheet, Text, View } from 'react-native';
import useThemeColors from '../../theme/useThemeColors.js';
import { spacing, typography } from '../../theme/tokens.js';

export default function BulletList({ items }) {
  const colors = useThemeColors();

  return (
    <View style={styles.list}>
      {items.map((parts, index) => (
        <View key={index} style={styles.item}>
          <View style={[styles.marker, { backgroundColor: colors.accent }]} />
          <Text style={[styles.text, { color: colors.muted }]}>
            {parts.map((part, partIndex) => (
              partIndex % 2
                ? <Text key={partIndex} style={[styles.strong, { color: colors.heading }]}>{part}</Text>
                : part
            ))}
          </Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  item: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    gap: spacing.sm,
  },
  marker: {
    borderRadius: 4,
    height: 7,
    marginTop: 9,
    width: 7,
  },
  text: {
    flex: 1,
    fontSize: 15,
    lineHeight: 24,
  },
  strong: {
    fontFamily: typography.fontFamily.semiBold,
  },
});
