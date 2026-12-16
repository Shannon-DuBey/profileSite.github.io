import DateBadge from '../atoms/DateBadge.jsx';
import Location from '../atoms/Location.jsx';
// Date pill and location line at the top of a work history card (global .job__when rules).
export default function JobMeta({ when, where }) {
  return (
    <p className="job__when">
      <DateBadge>{when}</DateBadge>
      <Location>{where}</Location>
    </p>
  );
}
