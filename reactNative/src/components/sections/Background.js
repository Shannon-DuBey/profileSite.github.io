import { StyleSheet, View } from 'react-native';
import { background } from '../../data/site.js';
import { spacing } from '../../theme/tokens.js';
import FactCard from '../organisms/FactCard.js';
import StatCard from '../organisms/StatCard.js';
import TagCard from '../organisms/TagCard.js';
import SectionFrame from '../layout/SectionFrame.js';
import SectionHeader from '../molecules/SectionHeader.js';

export default function Background() {
  return (
    <SectionFrame id="highlights" tone="band">
      <SectionHeader label={background.label} headline={background.headline} />
      <View style={styles.cards}>
        <StatCard title={background.impact.title} items={background.impact.items} />
        <FactCard title={background.leadership.title} items={background.leadership.items} />
        <TagCard title={background.industries.title} tags={background.industries.tags} />
        <FactCard
          title={background.education.title}
          items={background.education.items}
          columns={2}
        />
      </View>
    </SectionFrame>
  );
}

const styles = StyleSheet.create({
  cards: {
    gap: spacing.xl,
  },
});
