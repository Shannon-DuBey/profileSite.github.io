import Link from '../atoms/Link.jsx';
import Text from '../atoms/Text.jsx';
// One entry in the Experience sidebar: company name and role/year, linking to that job's card.
// `active` highlights the entry (accent border and color) while its job is in view.
export default function JobIndexItem({ id, company, sub, active }) {
  return (
    <li>
      <Link className="xp__item" href={`#${id}`} arrow={false} data-on={active ? '1' : '0'}>
        <span className="xp__bullet" aria-hidden="true"></span>
        <span>
          <Text variant="indexTitle">{company}</Text>
          <Text variant="indexSub">{sub}</Text>
        </span>
      </Link>
    </li>
  );
}
