import { StyleSheet, Text } from 'react-native';
import useThemeColors from '../../theme/useThemeColors.js';
import { typography } from '../../theme/tokens.js';
import TechChips from '../molecules/TechChips.js';
import SurfaceCard from './SurfaceCard.js';

export default function TagCard({ title, tags }) {
  const colors = useThemeColors();

  return (
    <SurfaceCard>
      <Text accessibilityRole="header" accessibilityLevel={3} style={[styles.title, { color: colors.heading }]}>
        {title}
      </Text>
      <TechChips tags={tags} />
    </SurfaceCard>
  );
}

const styles = StyleSheet.create({
  title: {
    fontFamily: typography.fontFamily.bold,
    fontSize: 22,
  },
});
