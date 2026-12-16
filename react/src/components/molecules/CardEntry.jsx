import Text from '../atoms/Text.jsx';
import Link from '../atoms/Link.jsx';
// One item in an InfoCard: title, subtitle and an optional muted detail line.
// Renders as a Link when the item has an `href` (e.g. an article), otherwise a plain block.
// Link opens web pages and PDFs in a new tab and downloads PowerPoint files (see atoms/Link.jsx).
export default function CardEntry({ title, sub, meta, href }) {
  const body = (
    <>
      <Text variant="entryTitle">{title}</Text>
      <Text variant="entrySub">{sub}</Text>
      {meta && <Text variant="entryMeta">{meta}</Text>}
    </>
  );
  return href
    ? <Link className="entry entry--link" href={href} arrow={false}>{body}</Link>
    : <div className="entry">{body}</div>;
}
