import { StyleSheet, View } from 'react-native';
import { radius, spacing } from '../../theme/tokens.js';
import SmallLogo from '../atoms/SmallLogo.js';
import Text from '../atoms/Text.js';
import useThemeColors from '../../theme/useThemeColors.js';

export default function SkillButton({ name, icon }) {
  const colors = useThemeColors();

  return (
    <View
      style={[
        styles.pill,
        { backgroundColor: icon ? colors.surface : colors.accentSoft },
        !icon && styles.textOnly,
      ]}
    >
      {icon && <SmallLogo name={icon} size={26} />}
      <Text variant="label">{name}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    alignItems: 'center',
    borderRadius: radius.pill,
    flexDirection: 'row',
    gap: spacing.xs,
    paddingHorizontal: spacing.sm,
    paddingVertical: 5,
  },
  textOnly: {
    paddingHorizontal: spacing.md,
  },
});
