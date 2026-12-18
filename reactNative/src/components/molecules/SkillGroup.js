import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import useThemeColors from '../../theme/useThemeColors.js';
import { layout, spacing, typography } from '../../theme/tokens.js';
import SkillButton from './SkillButton.js';

export default function SkillGroup({ title, tools, note }) {
  const { width } = useWindowDimensions();
  const colors = useThemeColors();
  const stacked = width <= 760;

  return (
    <View style={[styles.group, { borderColor: colors.line }, stacked && styles.stacked]}>
      <Text style={[styles.title, { color: colors.heading }]}>{title}</Text>
      <View style={styles.content}>
        <View style={styles.tools}>
          {tools.map(tool => (
            <SkillButton key={tool.name} name={tool.name} icon={tool.icon} />
          ))}
        </View>
        {note && <Text style={[styles.note, { color: colors.muted }]}>{note}</Text>}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  group: {
    alignItems: 'center',
    borderTopWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    gap: spacing.xl,
    paddingVertical: spacing.md,
  },
  stacked: {
    alignItems: 'stretch',
    flexDirection: 'column',
    gap: spacing.sm,
  },
  title: {
    fontFamily: typography.fontFamily.semiBold,
    fontSize: 16,
    width: 176,
  },
  content: {
    flex: 1,
    minWidth: 0,
  },
  tools: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  note: {
    fontSize: 13,
    marginTop: spacing.xs,
  },
});
