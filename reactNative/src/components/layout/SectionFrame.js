import { StyleSheet, useWindowDimensions, View } from 'react-native';
import PageContainer from './PageContainer.js';
import useThemeColors from '../../theme/useThemeColors.js';
import { fluidValue, layout } from '../../theme/tokens.js';

export default function SectionFrame({
  children,
  id,
  tone = 'default',
  first = false,
  hero = false,
  contentStyle,
}) {
  const { width } = useWindowDimensions();
  const colors = useThemeColors();
  const paddingMin = hero ? 48 : layout.sectionPaddingMin;
  const padding = fluidValue(
    width,
    paddingMin,
    layout.sectionPaddingMax,
    layout.sectionPaddingRatio,
  );
  const backgroundColor = tone === 'band' ? colors.sectionBand : colors.background;

  return (
    <View
      nativeID={id}
      style={[
        styles.section,
        {
          backgroundColor,
          borderColor: colors.line,
          borderTopWidth: first ? 0 : 4,
          paddingVertical: padding,
        },
        hero && styles.hero,
      ]}
    >
      <PageContainer style={contentStyle}>{children}</PageContainer>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    width: '100%',
  },
  hero: {
    overflow: 'hidden',
  },
});
