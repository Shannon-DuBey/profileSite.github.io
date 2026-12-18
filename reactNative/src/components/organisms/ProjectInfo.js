import { StyleSheet, View } from 'react-native';
import useThemeColors from '../../theme/useThemeColors.js';
import { spacing } from '../../theme/tokens.js';
import Link from '../atoms/Link.js';
import Text from '../atoms/Text.js';
import TechChips from '../molecules/TechChips.js';

export default function ProjectInfo({ project, linkLabel }) {
  const colors = useThemeColors();

  return (
    <View style={styles.body}>
      <Text variant="date">{project.date}</Text>
      <Text accessibilityRole="header" accessibilityLevel={3} variant="title">
        {project.title}
      </Text>
      <Text variant="tagline">{project.tagline}</Text>
      <Text variant="description">{project.description}</Text>
      <TechChips tags={project.tags} />
      <Link href={project.href} textStyle={{ color: colors.accent }}>
        {linkLabel}
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  body: {
    gap: spacing.sm,
  },
});
