import { Image } from 'expo-image';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import { about, img, profile } from '../../data/site.js';
import useThemeColors from '../../theme/useThemeColors.js';
import { layout, radius, shadows } from '../../theme/tokens.js';

export default function ProfileImage() {
  const { width } = useWindowDimensions();
  const colors = useThemeColors();
  if (width <= layout.breakpoints.mobile) return null;

  const figure = about.imageStyle === 'figure';
  return (
    <View style={[styles.frame, figure && styles.figure]}>
      <Image
        accessibilityLabel={`${about.imageAltPrefix}${profile.name}`}
        accessible
        contentFit={figure ? 'contain' : 'cover'}
        source={{ uri: img(about.image || 'avatar.svg') }}
        style={[
          styles.image,
          !figure && styles.framedImage,
          !figure && {
            backgroundColor: colors.surface,
            borderColor: colors.line,
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    flexShrink: 0,
    width: 220,
  },
  figure: {
    height: 300,
  },
  image: {
    aspectRatio: 4 / 5,
    height: '100%',
    width: '100%',
  },
  framedImage: {
    borderRadius: radius.medium,
    borderWidth: 1,
    ...shadows.card,
  },
});
