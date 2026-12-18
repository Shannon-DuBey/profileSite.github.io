import { Pressable, StyleSheet, Text, View } from 'react-native';
import useThemeColors from '../../theme/useThemeColors.js';
import { spacing, typography } from '../../theme/tokens.js';

export default function AccordionToggle({
  expanded,
  showLabel,
  hideLabel,
  onToggle,
  children,
  collapsible,
}) {
  const colors = useThemeColors();
  if (!collapsible) {
    return <View style={styles.button}>{children}</View>;
  }

  return (
    <Pressable
      accessibilityHint={expanded ? hideLabel : showLabel}
      accessibilityRole="button"
      accessibilityState={{ expanded }}
      onPress={onToggle}
      style={styles.button}
    >
      <View style={styles.content}>{children}</View>
      {collapsible && (
        <Text style={[styles.chevron, { color: colors.subtle }]}>
          {expanded ? '−' : '+'}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.md,
    justifyContent: 'space-between',
    minHeight: 44,
    width: '100%',
  },
  content: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  chevron: {
    fontFamily: typography.fontFamily.medium,
    fontSize: 22,
  },
});
