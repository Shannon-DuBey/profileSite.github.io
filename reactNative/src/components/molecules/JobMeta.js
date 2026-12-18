import { StyleSheet, View } from 'react-native';
import { spacing } from '../../theme/tokens.js';
import DateBadge from '../atoms/DateBadge.js';
import Location from '../atoms/Location.js';

export default function JobMeta({ when, where }) {
  return (
    <View style={styles.row}>
      <DateBadge>{when}</DateBadge>
      <Location>{where}</Location>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
});
