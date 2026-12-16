import { background } from '../../data/site.js';
import StatCard from '../organisms/StatCard.jsx';
import FactCard from '../organisms/FactCard.jsx';
import TagCard from '../organisms/TagCard.jsx';
import SectionLabel from '../atoms/SectionLabel.jsx';
import SectionHeadline from '../atoms/SectionHeadline.jsx';
// Four full-width cards stacked: impact, leadership, industries, education (two columns inside).
export default function Background() {
  return (
    <section id="highlights" className="section">
      <div className="container">
        <SectionLabel>{background.label}</SectionLabel>
        <SectionHeadline>{background.headline}</SectionHeadline>
        <div className="grid grid--stack">
          <StatCard title={background.impact.title} items={background.impact.items} />
          <FactCard title={background.leadership.title} items={background.leadership.items} />
          <TagCard title={background.industries.title} tags={background.industries.tags} />
          <FactCard title={background.education.title} items={background.education.items} columns={2} />
        </div>
      </div>
    </section>
  );
}
