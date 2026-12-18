import { StyleSheet, View } from 'react-native';
import useThemeColors from '../../theme/useThemeColors.js';
import { spacing } from '../../theme/tokens.js';
import Link from '../atoms/Link.js';
import Text from '../atoms/Text.js';

export default function JobIndexItem({ id, company, sub, active }) {
  const colors = useThemeColors();

  return (
    <Link
      arrow={false}
      href={`#${id}`}
      wrapText={false}
      style={[
        styles.link,
        {
          borderColor: active ? colors.accent : 'transparent',
          borderLeftColor: active ? colors.accent : colors.line,
        },
      ]}
      textStyle={styles.text}
      variant="plain"
    >
      <View>
        <Text variant="indexTitle">{company}</Text>
        <Text variant="indexSub">{sub}</Text>
      </View>
    </Link>
  );
}

const styles = StyleSheet.create({
  link: {
    borderLeftWidth: 2,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  text: {
    textAlign: 'left',
  },
});
