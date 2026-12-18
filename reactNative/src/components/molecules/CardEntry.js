import { Link as RouterLink } from 'expo-router';
import { Pressable, StyleSheet, Text as NativeText, View } from 'react-native';
import useThemeColors from '../../theme/useThemeColors.js';
import { spacing } from '../../theme/tokens.js';
import Text from '../atoms/Text.js';

export default function CardEntry({ title, sub, meta, href }) {
  const colors = useThemeColors();
  const content = (
    <View style={styles.content}>
      <Text variant="entryTitle">{title}</Text>
      <Text variant="entrySub">{sub}</Text>
      {meta && <Text variant="entryMeta">{meta}</Text>}
    </View>
  );

  if (!href) return content;

  return (
    <RouterLink
      href={href}
      asChild
      target={/\.pdf(\?.*)?$|^https?:\/\//i.test(href) ? '_blank' : undefined}
      rel="noopener noreferrer"
    >
      <Pressable accessibilityRole="link" style={styles.link}>
        {content}
        <NativeText style={{ color: colors.accent }}>→</NativeText>
      </Pressable>
    </RouterLink>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    gap: spacing.xxs,
    paddingVertical: spacing.sm,
  },
  link: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.sm,
  },
});
