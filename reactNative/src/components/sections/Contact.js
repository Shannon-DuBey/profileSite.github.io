import { StyleSheet, Text, View } from 'react-native';
import { contact, profile, resumeUrl } from '../../data/site.js';
import useThemeColors from '../../theme/useThemeColors.js';
import { spacing, typography } from '../../theme/tokens.js';
import Email from '../atoms/Email.js';
import SectionHeadline from '../atoms/SectionHeadline.js';
import SectionLabel from '../atoms/SectionLabel.js';
import ContactLinks from '../molecules/ContactLinks.js';
import SectionFrame from '../layout/SectionFrame.js';

const links = [
  ...(profile.showGithub ? [{ label: contact.githubLabel, href: profile.github }] : []),
  { label: contact.linkedinLabel, href: profile.linkedin },
  { label: contact.resumeLabel, href: resumeUrl },
];

export default function Contact() {
  const colors = useThemeColors();

  return (
    <SectionFrame id="contact">
      <View style={styles.contact}>
        <SectionLabel centered>{contact.label}</SectionLabel>
        <SectionHeadline style={styles.title}>{contact.headline}</SectionHeadline>
        <Text style={[styles.blurb, { color: colors.muted }]}>{contact.blurb}</Text>
        <Email user={profile.email.user} domain={profile.email.domain} />
        <ContactLinks links={links} />
      </View>
    </SectionFrame>
  );
}

const styles = StyleSheet.create({
  contact: {
    alignItems: 'center',
  },
  title: {
    fontSize: 56,
    lineHeight: 66,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  blurb: {
    fontSize: 16,
    lineHeight: 27,
    maxWidth: 560,
    textAlign: 'center',
  },
});
