import { Text as NativeText, StyleSheet } from 'react-native';
import useThemeColors from '../../theme/useThemeColors.js';
import { spacing, typography } from '../../theme/tokens.js';

export default function Text({ variant = 'body', style, ...props }) {
  const colors = useThemeColors();
  const color = {
    body: colors.muted,
    company: colors.muted,
    summary: colors.muted,
    date: colors.subtle,
    title: colors.heading,
    tagline: colors.accent,
    description: colors.muted,
    cardTitle: colors.heading,
    entryTitle: colors.heading,
    entrySub: colors.muted,
    entryMeta: colors.subtle,
    groupTitle: colors.heading,
    label: colors.text,
    indexTitle: colors.text,
    indexSub: colors.subtle,
    role: colors.heading,
  }[variant] || colors.text;

  return (
    <NativeText
      {...props}
      style={[styles.base, styles[variant], { color }, style]}
    />
  );
}

const styles = StyleSheet.create({
  base: {
    fontFamily: typography.fontFamily.regular,
  },
  body: {
    fontSize: 17,
    lineHeight: 29,
    marginBottom: spacing.md,
  },
  role: {
    fontFamily: typography.fontFamily.medium,
    fontSize: 19,
  },
  company: {
    fontFamily: typography.fontFamily.medium,
    fontSize: 16,
  },
  summary: {
    fontSize: 16,
    lineHeight: 26,
    marginTop: spacing.sm,
  },
  date: {
    fontFamily: typography.fontFamily.semiBold,
    fontSize: 13,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  title: {
    fontFamily: typography.fontFamily.bold,
    fontSize: 26,
    lineHeight: 32,
  },
  tagline: {
    fontFamily: typography.fontFamily.medium,
    fontSize: 17,
    lineHeight: 25,
  },
  description: {
    fontSize: 16,
    lineHeight: 27,
  },
  cardTitle: {
    fontFamily: typography.fontFamily.bold,
    fontSize: 22,
  },
  entryTitle: {
    fontFamily: typography.fontFamily.semiBold,
    fontSize: 16,
  },
  entrySub: {
    fontSize: 15,
    lineHeight: 22,
  },
  entryMeta: {
    fontSize: 13,
  },
  groupTitle: {
    fontFamily: typography.fontFamily.semiBold,
    fontSize: 16,
  },
  label: {
    fontFamily: typography.fontFamily.medium,
    fontSize: 14,
  },
  indexTitle: {
    fontFamily: typography.fontFamily.semiBold,
    fontSize: 16,
  },
  indexSub: {
    fontSize: 13,
    lineHeight: 20,
  },
});
