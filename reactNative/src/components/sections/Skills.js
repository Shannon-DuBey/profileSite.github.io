import { StyleSheet, View } from 'react-native';
import useThemeColors from '../../theme/useThemeColors.js';
import { skills } from '../../data/site.js';
import SectionHeader from '../molecules/SectionHeader.js';
import SkillGroup from '../molecules/SkillGroup.js';
import SectionFrame from '../layout/SectionFrame.js';

export default function Skills() {
  const colors = useThemeColors();

  return (
    <SectionFrame id="skills">
      <SectionHeader label={skills.label} headline={skills.headline} />
      <View style={[styles.groups, { borderColor: colors.line }]}>
        {skills.groups.map(group => (
          <SkillGroup
            key={group.title}
            title={group.title}
            tools={group.tools}
            note={group.note}
          />
        ))}
      </View>
    </SectionFrame>
  );
}

const styles = StyleSheet.create({
  groups: {
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
});
