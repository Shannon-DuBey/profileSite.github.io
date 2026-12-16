import JobIndexItem from './JobIndexItem.jsx';
// Sticky list of jobs beside the work history cards (hidden on mobile by the global .xp__list rules).
// activeId: id of the job currently in view, highlighted in the list.
export default function JobIndex({ jobs, activeId, label }) {
  return (
    <ol className="xp__list" aria-label={label}>
      {jobs.map(j => (
        <JobIndexItem key={j.id} id={j.id} company={j.company} sub={j.index} active={activeId === j.id} />
      ))}
    </ol>
  );
}
