import { useState } from 'react';
import { StyleSheet, Text as NativeText, View } from 'react-native';
import { experience } from '../../data/site.js';
import useThemeColors from '../../theme/useThemeColors.js';
import { layout, spacing, typography } from '../../theme/tokens.js';
import useHydratedWindowWidth from '../../hooks/useHydratedWindowWidth.js';
import BulletList from '../molecules/BulletList.js';
import JobMeta from '../molecules/JobMeta.js';
import TechChips from '../molecules/TechChips.js';
import Text from '../atoms/Text.js';
import AccordionToggle from '../molecules/AccordionToggle.js';
import SurfaceCard from './SurfaceCard.js';

export default function WorkHistoryCard({ job }) {
  const width = useHydratedWindowWidth();
  const colors = useThemeColors();
  const collapsible = width <= layout.breakpoints.tablet;
  const [open, setOpen] = useState(false);
  const expanded = !collapsible || open;

  return (
    <SurfaceCard nativeID={job.id} style={styles.card}>
      <JobMeta when={job.when} where={job.where} />
      <AccordionToggle
        collapsible={collapsible}
        expanded={expanded}
        hideLabel={experience.hideDetails}
        onToggle={() => setOpen(value => !value)}
        showLabel={experience.showDetails}
      >
        <NativeText accessibilityRole="header" accessibilityLevel={3} style={[styles.role, { color: colors.heading }]}>
          {job.title}
        </NativeText>
        <Text variant="company">— {job.company}</Text>
      </AccordionToggle>
      {expanded && (
        <View style={styles.body}>
          <Text variant="summary">{job.lede}</Text>
          <BulletList items={job.points} />
          <TechChips tags={job.tags} />
        </View>
      )}
    </SurfaceCard>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: spacing.xl,
  },
  role: {
    fontFamily: typography.fontFamily.bold,
    fontSize: 21,
    lineHeight: 29,
  },
  body: {
    marginTop: spacing.sm,
  },
});
