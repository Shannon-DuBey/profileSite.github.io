import { StyleSheet, useWindowDimensions, View } from 'react-native';
import { fluidValue, layout } from '../../theme/tokens.js';

export default function PageContainer({
  children,
  maxWidth = layout.maxWidth,
  style,
  ...props
}) {
  const { width } = useWindowDimensions();
  const paddingHorizontal = fluidValue(
    width,
    layout.pageGutterMin,
    layout.pageGutterMax,
    layout.pageGutterRatio,
  );

  return (
    <View
      {...props}
      style={[styles.container, { maxWidth, paddingHorizontal }, style]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignSelf: 'center',
    width: '100%',
  },
});
