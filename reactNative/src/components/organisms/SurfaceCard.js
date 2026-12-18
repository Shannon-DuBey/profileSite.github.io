import { StyleSheet, View } from 'react-native';
import useThemeColors from '../../theme/useThemeColors.js';
import { radius, shadows, spacing } from '../../theme/tokens.js';

export default function SurfaceCard({ children, style, ...props }) {
  const colors = useThemeColors();

  return (
    <View
      {...props}
      style={[
        styles.card,
        { backgroundColor: colors.surface, borderColor: colors.line },
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.medium,
    borderWidth: 1,
    padding: spacing.xl,
    ...shadows.card,
  },
});
