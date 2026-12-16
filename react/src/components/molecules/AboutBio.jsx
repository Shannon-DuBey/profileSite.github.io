import SectionHeadline from '../atoms/SectionHeadline.jsx';
import Text from '../atoms/Text.jsx';
import Link from '../atoms/Link.jsx';
import { about, myPath, myPathUrl } from '../../data/site.js';
import ProfileImage from '../atoms/ProfileImage.jsx';
import FactGrid from './FactGrid.jsx';
// About section content: headline, then the picture beside the bio paragraphs (never taller than the text), then a "How I work" 2x2 grid of short facts.
// Paragraphs use the plain `body` variant and inherit the muted, larger .about__body text style.
// howIWork: { title, items: [{ title, sub }] }
export default function AboutBio({ headline, paragraphs, howIWork }) {
  return (
    <div className="about__body">
      <SectionHeadline>{headline}</SectionHeadline>
      <div className="about__intro">
        <div className={`about__pic${about.imageStyle === 'figure' ? ' about__pic--figure' : ''}`}><ProfileImage /></div>
        <div className="about__text">
          {paragraphs.map((t, i) => <Text variant="body" key={i}>{t}</Text>)}
          {myPath && <p><Link href={myPathUrl}>{myPath.links.about}</Link></p>}
        </div>
      </div>
      <h3 className="about__how">{howIWork.title}</h3>
      <FactGrid items={howIWork.items} columns={2} />
    </div>
  );
}
