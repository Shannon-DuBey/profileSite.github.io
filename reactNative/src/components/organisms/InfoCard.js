import { StyleSheet, View } from 'react-native';
import { spacing } from '../../theme/tokens.js';
import CardEntry from '../molecules/CardEntry.js';
import Divider from '../atoms/Divider.js';
import Text from '../atoms/Text.js';
import SurfaceCard from './SurfaceCard.js';

export default function InfoCard({ title, items }) {
  return (
    <SurfaceCard>
      <Text accessibilityRole="header" accessibilityLevel={3} variant="cardTitle">
        {title}
      </Text>
      <View style={styles.entries}>
        {items.map((item, index) => (
          <View key={item.title}>
            {index > 0 && <Divider />}
            <CardEntry {...item} />
          </View>
        ))}
      </View>
    </SurfaceCard>
  );
}

const styles = StyleSheet.create({
  entries: {
    marginTop: spacing.sm,
  },
});
