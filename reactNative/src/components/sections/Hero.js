import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { hero, profile } from '../../data/site.js';
import useThemeColors from '../../theme/useThemeColors.js';
import { fluidValue, spacing, typography } from '../../theme/tokens.js';
import Button from '../atoms/Button.js';
import SectionFrame from '../layout/SectionFrame.js';

export default function Hero() {
  const { width } = useWindowDimensions();
  const colors = useThemeColors();
  const [first, ...rest] = profile.name.split(' ');
  const titleSize = fluidValue(
    width,
    typography.heroSizeMin,
    typography.heroSizeMax,
    typography.heroSizeRatio,
  );

  return (
    <SectionFrame first hero>
      <View style={styles.hero}>
        <View style={styles.titleBlock}>
          <View
            pointerEvents="none"
            style={[
              styles.highlight,
              {
                backgroundColor: colors.heroBand,
                height: titleSize * 0.38,
                top: titleSize * 0.57,
              },
            ]}
          />
          <Text
            accessibilityRole="header"
            accessibilityLevel={1}
            style={[
              styles.title,
              {
                color: colors.heading,
                fontSize: titleSize,
                lineHeight: titleSize * 1.2,
                letterSpacing: titleSize * -0.03,
              },
            ]}
          >
            {first}{' '}
            <Text style={[styles.accentName, { backgroundColor: colors.accentSoft }]}>
              {rest.join(' ')}
            </Text>
          </Text>
          <View style={styles.roleRow}>
            <View style={[styles.shortRule, { backgroundColor: colors.accent }]} />
            <Text style={[styles.role, { color: colors.muted }]}>{profile.role}</Text>
            <View style={[styles.longRule, { backgroundColor: colors.accent }]} />
          </View>
        </View>
        <View style={styles.intro}>
          <Text style={[styles.tagline, { color: colors.muted }]}>
            {hero.tagline.map((part, index) => (
              index % 2
                ? <Text key={index} style={[styles.strong, { color: colors.heading }]}>{part}</Text>
                : part
            ))}
          </Text>
          <Button arrow={false} href="#skills">
            {hero.button} <Text style={[styles.downArrow, { color: colors.accentInk }]}>↓</Text>
          </Button>
        </View>
      </View>
    </SectionFrame>
  );
}

const styles = StyleSheet.create({
  hero: {
    gap: spacing.xl,
  },
  titleBlock: {
    alignSelf: 'flex-start',
    maxWidth: '100%',
    position: 'relative',
  },
  highlight: {
    left: -2000,
    position: 'absolute',
    right: -2000,
    zIndex: -1,
  },
  title: {
    fontFamily: typography.fontFamily.extraBold,
  },
  accentName: {
    fontFamily: typography.fontFamily.extraBold,
  },
  roleRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  shortRule: {
    borderRadius: 2,
    height: 2,
    width: 15,
  },
  longRule: {
    borderRadius: 2,
    flex: 1,
    height: 2,
    minWidth: 10,
  },
  role: {
    fontFamily: typography.fontFamily.medium,
    fontSize: 15,
  },
  intro: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xl,
  },
  tagline: {
    flex: 1,
    fontSize: 19,
    lineHeight: 31,
    maxWidth: 650,
    minWidth: 240,
  },
  strong: {
    fontFamily: typography.fontFamily.bold,
  },
  downArrow: {
    fontFamily: typography.fontFamily.bold,
  },
});
