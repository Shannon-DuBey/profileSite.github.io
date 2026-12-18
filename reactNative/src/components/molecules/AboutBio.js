import { StyleSheet, Text as NativeText, View } from 'react-native';
import { about, myPath, myPathUrl } from '../../data/site.js';
import useThemeColors from '../../theme/useThemeColors.js';
import { layout, spacing, typography } from '../../theme/tokens.js';
import useHydratedWindowWidth from '../../hooks/useHydratedWindowWidth.js';
import SectionHeadline from '../atoms/SectionHeadline.js';
import ProfileImage from '../atoms/ProfileImage.js';
import Link from '../atoms/Link.js';
import FactGrid from './FactGrid.js';

export default function AboutBio({ headline, paragraphs, howIWork }) {
  const width = useHydratedWindowWidth();
  const colors = useThemeColors();
  const showPicture = width > layout.breakpoints.mobile;

  return (
    <View>
      <SectionHeadline>{headline}</SectionHeadline>
      <View style={[styles.intro, showPicture && styles.withPicture]}>
        {showPicture && <ProfileImage />}
        <View style={styles.copy}>
          {paragraphs.map((paragraph, index) => (
            <NativeText key={index} style={[styles.paragraph, { color: colors.muted }]}>
              {paragraph}
            </NativeText>
          ))}
          {myPath && (
            <Link href={myPathUrl} arrow={false}>
              {myPath.links.about}
            </Link>
          )}
        </View>
      </View>
      <NativeText accessibilityRole="header" accessibilityLevel={3} style={[styles.how, { color: colors.heading }]}>
        {howIWork.title}
      </NativeText>
      <FactGrid items={howIWork.items} columns={2} />
    </View>
  );
}

const styles = StyleSheet.create({
  intro: {
    flexDirection: 'column',
    gap: spacing.lg,
  },
  withPicture: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    gap: spacing.xxl,
  },
  copy: {
    flex: 1,
    minWidth: 0,
  },
  paragraph: {
    fontFamily: typography.fontFamily.regular,
    fontSize: 17,
    lineHeight: 29,
    marginBottom: spacing.md,
  },
  how: {
    fontFamily: typography.fontFamily.bold,
    fontSize: 20,
    marginTop: spacing.xxl,
  },
});
