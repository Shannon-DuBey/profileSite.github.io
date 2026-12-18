import { StyleSheet, View } from 'react-native';
import useThemeColors from '../../theme/useThemeColors.js';

export default function Divider() {
  const colors = useThemeColors();

  return <View accessibilityElementsHidden style={[styles.divider, { borderColor: colors.line }]} />;
}

const styles = StyleSheet.create({
  divider: {
    borderTopWidth: StyleSheet.hairlineWidth,
    marginVertical: 8,
  },
});
