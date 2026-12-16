import TechChip from '../atoms/TechChip.jsx';

// Row of technology tags shown at the bottom of job and project cards.
export default function TechChips({ tags }) {
  return (
    <div className="s-chips">
      {tags.map(t => <TechChip key={t}>{t}</TechChip>)}
    </div>
  );
}
