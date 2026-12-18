import { StyleSheet, useWindowDimensions, View } from 'react-native';
import { nav, projects, resumeUrl } from '../../data/site.js';
import useThemeColors from '../../theme/useThemeColors.js';
import { layout, spacing } from '../../theme/tokens.js';
import Button from '../atoms/Button.js';
import Link from '../atoms/Link.js';
import ThemeToggleButton from '../atoms/ThemeToggleButton.js';
import PageContainer from '../layout/PageContainer.js';

export default function Nav() {
  const { width } = useWindowDimensions();
  const colors = useThemeColors();
  const links = nav.links.filter(link => projects.show !== false || link.id !== 'work');

  return (
    <View
      style={[
        styles.nav,
        { backgroundColor: colors.navBackground, borderColor: colors.line },
      ]}
    >
      <PageContainer style={styles.inner}>
        <View
          accessibilityLabel={nav.menuLabel}
          accessibilityRole="navigation"
          style={[
            styles.links,
            width <= layout.breakpoints.mobile && styles.mobileLinks,
          ]}
        >
          {links.map(link => (
            <Link key={link.id} arrow={false} href={`#${link.id}`} variant="plain">
              {link.label}
            </Link>
          ))}
          <Button arrow={false} href={resumeUrl} size="small">
            {nav.resumeButton}
          </Button>
          <ThemeToggleButton
            size={width <= layout.breakpoints.mobile ? 36 : 40}
          />
        </View>
      </PageContainer>
    </View>
  );
}

const styles = StyleSheet.create({
  nav: {
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  inner: {
    alignItems: 'center',
    flexDirection: 'row',
    minHeight: 64,
    paddingVertical: spacing.xs,
  },
  links: {
    alignItems: 'center',
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.lg,
    justifyContent: 'flex-end',
  },
  mobileLinks: {
    gap: spacing.xs,
    justifyContent: 'center',
  },
});
