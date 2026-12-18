import { StyleSheet, Text, View } from 'react-native';
import { footer, myPath, myPathUrl, profile } from '../../data/site.js';
import useThemeColors from '../../theme/useThemeColors.js';
import { spacing, typography } from '../../theme/tokens.js';
import Link from '../atoms/Link.js';
import PageContainer from '../layout/PageContainer.js';

export default function Footer() {
  const colors = useThemeColors();

  return (
    <View style={[styles.footer, { borderColor: colors.line }]}>
      <PageContainer style={styles.inner}>
        <Text style={[styles.copyright, { color: colors.subtle }]}>
          © {new Date().getFullYear()} {profile.name}
        </Text>
        <View style={styles.links}>
          {myPath && (
            <Link arrow={false} href={myPathUrl} variant="plain">
              {myPath.links.footer}
            </Link>
          )}
          <Link arrow={false} href="#top" variant="plain">
            {footer.backToTop}
          </Link>
        </View>
      </PageContainer>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingVertical: spacing.xl,
  },
  inner: {
    alignItems: 'center',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
    justifyContent: 'space-between',
  },
  copyright: {
    fontFamily: typography.fontFamily.regular,
    fontSize: 14,
  },
  links: {
    alignItems: 'center',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.lg,
  },
});
