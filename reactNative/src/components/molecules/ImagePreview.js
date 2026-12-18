import { Image } from 'expo-image';
import { Link as RouterLink } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import useThemeColors from '../../theme/useThemeColors.js';
import { radius, shadows } from '../../theme/tokens.js';

export default function ImagePreview({ src, alt = '', href, style }) {
  const colors = useThemeColors();
  const image = (
    <Image
      accessibilityLabel={alt || undefined}
      accessible={Boolean(alt)}
      contentFit="cover"
      source={{ uri: src }}
      style={styles.image}
    />
  );

  if (!href) {
    return <View style={[styles.preview, { borderColor: colors.line }, style]}>{image}</View>;
  }

  return (
    <RouterLink href={href} asChild>
      <Pressable
        accessibilityRole="link"
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        style={[styles.preview, { borderColor: colors.line }, style]}
      >
        {image}
      </Pressable>
    </RouterLink>
  );
}

const styles = StyleSheet.create({
  preview: {
    aspectRatio: 16 / 9,
    borderRadius: radius.medium,
    borderWidth: 1,
    overflow: 'hidden',
    ...shadows.card,
    width: '100%',
  },
  image: {
    height: '100%',
    width: '100%',
  },
});
