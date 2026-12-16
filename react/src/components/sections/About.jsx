import { about } from '../../data/site.js';
import useReveal from '../../hooks/useReveal.js';
import SectionLabel from '../atoms/SectionLabel.jsx';
import AboutBio from '../molecules/AboutBio.jsx';
// The picture sits under the headline (inside AboutBio) and floats left, so the text wraps around it.
export default function About() {
  const ref = useReveal();
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionLabel>{about.label}</SectionLabel>
        <div className="about" ref={ref}>
          <AboutBio headline={about.headline} paragraphs={about.paragraphs} howIWork={about.howIWork} />
        </div>
      </div>
    </section>
  );
}
