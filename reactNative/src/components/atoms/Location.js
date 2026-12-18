import { StyleSheet, Text } from 'react-native';
import useThemeColors from '../../theme/useThemeColors.js';
import { typography } from '../../theme/tokens.js';

export default function Location({ children }) {
  const colors = useThemeColors();
  return <Text style={[styles.location, { color: colors.subtle }]}>{children}</Text>;
}

const styles = StyleSheet.create({
  location: {
    fontFamily: typography.fontFamily.medium,
    fontSize: 14,
  },
});
