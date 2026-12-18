import { StyleSheet, useWindowDimensions, View } from 'react-native';
import { img, projects } from '../../data/site.js';
import { layout, spacing } from '../../theme/tokens.js';
import ImagePreview from '../molecules/ImagePreview.js';
import SectionHeader from '../molecules/SectionHeader.js';
import ProjectInfo from '../organisms/ProjectInfo.js';
import SectionFrame from '../layout/SectionFrame.js';

function ProjectCase({ project, index }) {
  const { width } = useWindowDimensions();
  const wide = width > 860;
  const reverse = wide && index % 2 === 1;

  return (
    <View style={[styles.case, wide && styles.wide, reverse && styles.reverse]}>
      <ImagePreview
        href={project.href}
        src={img(project.image)}
        style={wide && styles.image}
      />
      <View style={[styles.info, wide && styles.infoWide]}>
        <ProjectInfo project={project} linkLabel={projects.viewLabel} />
      </View>
    </View>
  );
}

export default function Projects() {
  return (
    <SectionFrame id="work">
      <SectionHeader label={projects.label} headline={projects.headline} />
      <View style={styles.cases}>
        {projects.items.map((project, index) => (
          <ProjectCase key={project.title} project={project} index={index} />
        ))}
      </View>
    </SectionFrame>
  );
}

const styles = StyleSheet.create({
  cases: {
    gap: spacing.xxxl,
  },
  case: {
    gap: spacing.lg,
  },
  wide: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.xxxl,
  },
  reverse: {
    flexDirection: 'row-reverse',
  },
  image: {
    flex: 1.1,
  },
  info: {
    width: '100%',
  },
  infoWide: {
    flex: 0.9,
    minWidth: 0,
  },
});
