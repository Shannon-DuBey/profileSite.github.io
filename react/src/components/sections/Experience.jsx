import { experience } from '../../data/site.js';
import useActiveId from '../../hooks/useActiveId.js';
import SectionHeader from '../molecules/SectionHeader.jsx';
import JobIndex from '../molecules/JobIndex.jsx';
import WorkHistoryCard from '../organisms/WorkHistoryCard.jsx';
// Two columns: sticky sidebar (header + job index) and the work history cards.
// The index highlights whichever job is crossing the middle of the screen.
const { jobs } = experience;
export default function Experience() {
  const active = useActiveId(jobs.map(j => j.id));
  return (
    <section id="experience" className="section xp">
      <div className="container xp__grid">
        <aside className="xp__index">
          <SectionHeader label={experience.label} headline={experience.headline} flush />
          <JobIndex jobs={jobs} activeId={active} label={experience.rolesLabel} />
        </aside>
        <div className="xp__detail">
          {jobs.map(j => <WorkHistoryCard job={j} key={j.id} />)}
        </div>
      </div>
    </section>
  );
}
