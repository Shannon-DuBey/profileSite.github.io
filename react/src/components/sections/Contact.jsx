import { profile, contact, resumeUrl } from '../../data/site.js';
import SectionLabel from '../atoms/SectionLabel.jsx';
import SectionHeadline from '../atoms/SectionHeadline.jsx';
import Text from '../atoms/Text.jsx';
import Email from '../atoms/Email.jsx';
import ContactLinks from '../molecules/ContactLinks.jsx';
const links = [
  // Set profile.showGithub to true in data/site.json to show the GitHub link
  ...(profile.showGithub ? [{ label: contact.githubLabel, href: profile.github }] : []),
  { label: contact.linkedinLabel, href: profile.linkedin },
  { label: contact.resumeLabel, href: resumeUrl },
];
export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="container">
        <SectionLabel>{contact.label}</SectionLabel>
        <SectionHeadline className="contact__title">{contact.headline}</SectionHeadline>
        <Text variant="body">{contact.blurb}</Text>
        <Email user={profile.email.user} domain={profile.email.domain} />
        <ContactLinks links={links} />
      </div>
    </section>
  );
}
