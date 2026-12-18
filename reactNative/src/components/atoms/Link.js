import { Link as RouterLink } from 'expo-router';
import { Pressable, StyleSheet, Text as NativeText } from 'react-native';
import useThemeColors from '../../theme/useThemeColors.js';
import { spacing, typography } from '../../theme/tokens.js';

const DOWNLOAD = /\.(pptx?|key)(\?.*)?$/i;
const NEW_TAB = /\.pdf(\?.*)?$|^https?:\/\//i;

export default function Link({
  href,
  children,
  arrow = true,
  download,
  variant = 'action',
  wrapText = true,
  style,
  textStyle,
  ...props
}) {
  const colors = useThemeColors();
  const isDownload = download ?? DOWNLOAD.test(href);
  const newTab = !isDownload && NEW_TAB.test(href);
  const linkStyle = variant === 'email'
    ? styles.email
    : variant === 'plain'
      ? styles.plain
      : styles.action;

  return (
    <RouterLink
      href={href}
      asChild
      download={isDownload || undefined}
      target={newTab ? '_blank' : undefined}
      rel={newTab ? 'noopener noreferrer' : undefined}
    >
      <Pressable
        {...props}
        accessibilityRole="link"
        style={({ pressed, hovered }) => [
          styles.link,
          linkStyle,
          {
            borderColor: colors.accent,
            backgroundColor: 'transparent',
            opacity: pressed ? 0.75 : 1,
          },
          variant === 'plain' && { backgroundColor: hovered ? colors.accentSoft : 'transparent' },
          style,
        ]}
      >
        {wrapText ? (
          <NativeText
            style={[
              styles.label,
              { color: colors.accent },
              textStyle,
            ]}
          >
            {children}
            {arrow ? ` ${isDownload ? '↓' : '→'}` : ''}
          </NativeText>
        ) : (
          <>
            {children}
            {arrow && (
              <NativeText
                style={[
                  styles.label,
                  { color: colors.accent },
                ]}
              >
                {isDownload ? '↓' : '→'}
              </NativeText>
            )}
          </>
        )}
      </Pressable>
    </RouterLink>
  );
}

const styles = StyleSheet.create({
  link: {
    alignSelf: 'flex-start',
  },
  action: {
    marginTop: spacing.lg,
    paddingVertical: spacing.xs,
  },
  plain: {
    paddingVertical: spacing.xs,
  },
  email: {
    marginVertical: spacing.md,
  },
  label: {
    fontFamily: typography.fontFamily.semiBold,
    fontSize: 16,
  },
});
