import { useState } from 'react';
import { experience } from '../../data/site.js';
import Text from '../atoms/Text.jsx';
import JobMeta from '../molecules/JobMeta.jsx';
import AccordionToggle from '../molecules/AccordionToggle.jsx';
import BulletList from '../molecules/BulletList.jsx';
import TechChips from '../molecules/TechChips.jsx';
// One job in the Experience section. On small screens the heading toggles the details open.
export default function WorkHistoryCard({ job }) {
  const [open, setOpen] = useState(false);
  const bodyId = `${job.id}-body`;
  return (
    <article className="job" id={job.id} data-open={open ? '1' : '0'}>
      <JobMeta when={job.when} where={job.where} />
      <h3>
        <AccordionToggle
          expanded={open} controls={bodyId} onToggle={() => setOpen(o => !o)}
          showLabel={experience.showDetails} hideLabel={experience.hideDetails}
        >
          <Text variant="role">{job.title}</Text> <Text variant="company">— {job.company}</Text>
        </AccordionToggle>
      </h3>
      <div className="job__body" id={bodyId}>
        <Text variant="summary">{job.lede}</Text>
        <BulletList items={job.points} />
        <TechChips tags={job.tags} />
      </div>
    </article>
  );
}
