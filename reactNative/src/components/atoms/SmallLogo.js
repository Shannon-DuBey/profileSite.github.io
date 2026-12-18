import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';
import { skillIcon } from '../../data/site.js';
import useThemeColors from '../../theme/useThemeColors.js';

export default function SmallLogo({ name, alt = '', size = 26 }) {
  const colors = useThemeColors();

  return (
    <View
      style={[
        styles.tile,
        { width: size, height: size, backgroundColor: colors.logoTile },
      ]}
    >
      <Image
        accessibilityLabel={alt || undefined}
        accessible={Boolean(alt)}
        contentFit="contain"
        source={{ uri: skillIcon(name) }}
        style={styles.image}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  tile: {
    alignItems: 'center',
    borderRadius: 999,
    justifyContent: 'center',
    padding: 4,
  },
  image: {
    height: '100%',
    width: '100%',
  },
});
