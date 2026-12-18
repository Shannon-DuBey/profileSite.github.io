import { StyleSheet, View } from 'react-native';
import { spacing } from '../../theme/tokens.js';
import Link from '../atoms/Link.js';

export default function ContactLinks({ links }) {
  return (
    <View style={styles.row}>
      {links.map(link => (
        <Link
          key={link.label}
          arrow={false}
          download={link.download}
          href={link.href}
          variant="plain"
        >
          {link.label}
        </Link>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xl,
    justifyContent: 'center',
  },
});
