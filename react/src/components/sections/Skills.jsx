import { skills } from '../../data/site.js';
import SectionHeader from '../molecules/SectionHeader.jsx';
import SkillGroup from '../molecules/SkillGroup.jsx';
// Skill categories as full-width rows separated by lines (global .skills__grid rules).
export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHeader label={skills.label} headline={skills.headline} />
        <div className="skills__grid">
          {skills.groups.map(g => <SkillGroup key={g.title} title={g.title} tools={g.tools} note={g.note} />)}
        </div>
      </div>
    </section>
  );
}
