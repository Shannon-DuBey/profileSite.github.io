import { StyleSheet, View } from 'react-native';
import { experience } from '../../data/site.js';
import { layout, spacing } from '../../theme/tokens.js';
import useHydratedWindowWidth from '../../hooks/useHydratedWindowWidth.js';
import SectionHeader from '../molecules/SectionHeader.js';
import JobIndex from '../molecules/JobIndex.js';
import WorkHistoryCard from '../organisms/WorkHistoryCard.js';
import SectionFrame from '../layout/SectionFrame.js';

export default function Experience() {
  const width = useHydratedWindowWidth();
  const wide = width > layout.breakpoints.tablet;

  return (
    <SectionFrame id="experience" tone="band" contentStyle={styles.container}>
      <View style={[styles.grid, wide && styles.wide]}>
        <View style={wide && styles.index}>
          <SectionHeader
            flush={wide}
            label={experience.label}
            headline={experience.headline}
          />
          {wide && (
            <JobIndex jobs={experience.jobs} label={experience.rolesLabel} />
          )}
        </View>
        <View style={styles.details}>
          {experience.jobs.map(job => (
            <WorkHistoryCard key={job.id} job={job} />
          ))}
        </View>
      </View>
    </SectionFrame>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  grid: {
    gap: spacing.xl,
  },
  wide: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    gap: spacing.xxxl,
  },
  index: {
    flex: 0.75,
    minWidth: 0,
  },
  details: {
    flex: 1.6,
    gap: spacing.xl,
    minWidth: 0,
  },
});
