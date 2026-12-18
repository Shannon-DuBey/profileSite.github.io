import { StyleSheet, Text } from 'react-native';
import useThemeColors from '../../theme/useThemeColors.js';
import { typography } from '../../theme/tokens.js';
import FactGrid from '../molecules/FactGrid.js';
import SurfaceCard from './SurfaceCard.js';

export default function FactCard({ title, items, columns }) {
  const colors = useThemeColors();

  return (
    <SurfaceCard>
      <Text accessibilityRole="header" accessibilityLevel={3} style={[styles.title, { color: colors.heading }]}>
        {title}
      </Text>
      <FactGrid items={items} columns={columns} />
    </SurfaceCard>
  );
}

const styles = StyleSheet.create({
  title: {
    fontFamily: typography.fontFamily.bold,
    fontSize: 22,
  },
});
