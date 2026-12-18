import { StyleSheet, View } from 'react-native';
import { spacing } from '../../theme/tokens.js';
import TechChip from '../atoms/TechChip.js';

export default function TechChips({ tags }) {
  return (
    <View style={styles.row}>
      {tags.map(tag => <TechChip key={tag}>{tag}</TechChip>)}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
    marginTop: spacing.md,
  },
});
