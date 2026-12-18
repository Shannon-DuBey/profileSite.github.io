import { Link as RouterLink } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import useThemeColors from '../../theme/useThemeColors.js';
import { radius, typography } from '../../theme/tokens.js';

const DOWNLOAD = /\.(pptx?|key)(\?.*)?$/i;
const NEW_TAB = /\.pdf(\?.*)?$|^https?:\/\//i;

export default function Button({
  href,
  children,
  size = 'medium',
  arrow = false,
  download,
  target,
  rel,
  style,
  textStyle,
  ...props
}) {
  const colors = useThemeColors();
  const isDownload = download ?? DOWNLOAD.test(href || '');
  const newTab = !isDownload && (target === '_blank' || NEW_TAB.test(href || ''));
  const buttonStyle = StyleSheet.flatten([
    styles.button,
    size === 'small' && styles.smallButton,
    { backgroundColor: colors.accent, borderColor: colors.accent },
    style,
  ]);
  const button = (
    <TouchableOpacity
      {...props}
      accessibilityRole={href ? 'link' : 'button'}
      activeOpacity={0.75}
      style={buttonStyle}
    >
      <Text
        style={[
          styles.label,
          size === 'small' && styles.smallLabel,
          { color: colors.accentInk },
          textStyle,
        ]}
      >
        {children}
        {arrow ? (isDownload ? ' ↓' : ' →') : ''}
      </Text>
    </TouchableOpacity>
  );

  if (!href) return button;

  return (
    <RouterLink
      href={href}
      asChild
      download={isDownload || undefined}
      target={target ?? (newTab ? '_blank' : undefined)}
      rel={rel ?? (newTab ? 'noopener noreferrer' : undefined)}
    >
      {button}
    </RouterLink>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    alignSelf: 'flex-start',
    borderRadius: radius.small,
    borderWidth: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    paddingHorizontal: 21,
    paddingVertical: 11,
  },
  smallButton: {
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  label: {
    fontFamily: typography.fontFamily.semiBold,
    fontSize: 16,
    lineHeight: 27,
  },
  smallLabel: {
    fontSize: 14,
    lineHeight: 24,
  },
});
