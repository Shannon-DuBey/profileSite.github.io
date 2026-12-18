import { about } from '../../data/site.js';
import AboutBio from '../molecules/AboutBio.js';
import SectionFrame from '../layout/SectionFrame.js';
import SectionLabel from '../atoms/SectionLabel.js';

export default function About() {
  return (
    <SectionFrame id="about" tone="band">
      <SectionLabel>{about.label}</SectionLabel>
      <AboutBio
        headline={about.headline}
        howIWork={about.howIWork}
        paragraphs={about.paragraphs}
      />
    </SectionFrame>
  );
}
