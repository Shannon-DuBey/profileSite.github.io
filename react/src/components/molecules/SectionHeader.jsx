import SectionLabel from '../atoms/SectionLabel.jsx';
import SectionHeadline from '../atoms/SectionHeadline.jsx';
// Small uppercase label above the section's main headline (e.g. "Skills" / "Tech I work with").
// Styled by the global .section__head rules, which add space below it.
// flush: drop that bottom space (used where the header sits in a sticky sidebar, e.g. Experience).
export default function SectionHeader({ label, headline, flush = false }) {
  return (
    <div className={`section__head${flush ? ' section__head--flush' : ''}`}>
      <SectionLabel>{label}</SectionLabel>
      <SectionHeadline>{headline}</SectionHeadline>
    </div>
  );
}
