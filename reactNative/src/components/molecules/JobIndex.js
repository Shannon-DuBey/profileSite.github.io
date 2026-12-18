import { StyleSheet, View } from 'react-native';
import useThemeColors from '../../theme/useThemeColors.js';
import { spacing } from '../../theme/tokens.js';
import JobIndexItem from './JobIndexItem.js';

export default function JobIndex({ jobs, label }) {
  const colors = useThemeColors();

  return (
    <View accessibilityRole="list" accessibilityLabel={label} style={styles.list}>
      {jobs.map(job => (
        <JobIndexItem
          key={job.id}
          id={job.id}
          company={job.company}
          sub={job.index}
          active={false}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    borderLeftWidth: 2,
    gap: spacing.xs,
    marginTop: spacing.xl,
    paddingLeft: spacing.xs,
  },
});
