import { StyleSheet, View } from 'react-native';
import SectionHeadline from '../atoms/SectionHeadline.js';
import SectionLabel from '../atoms/SectionLabel.js';
import { spacing } from '../../theme/tokens.js';

export default function SectionHeader({ label, headline, flush = false }) {
  return (
    <View style={[styles.header, flush && styles.flush]}>
      <SectionLabel>{label}</SectionLabel>
      <SectionHeadline style={flush && styles.flushHeadline}>{headline}</SectionHeadline>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    marginBottom: spacing.xxl,
  },
  flush: {
    marginBottom: 0,
  },
  flushHeadline: {
    marginBottom: 0,
  },
});
