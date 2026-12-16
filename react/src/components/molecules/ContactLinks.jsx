import Link from '../atoms/Link.jsx';
// Row of plain text links under the email (GitHub, LinkedIn, Resume). Styled by .contact__links.
// Each item: { label, href, download? }. Web links open in a new tab (see atoms/Link.jsx).
export default function ContactLinks({ links }) {
  return (
    <div className="contact__links">
      {links.map(l => (
        <Link key={l.label} href={l.href} download={l.download} className="" arrow={false}>{l.label}</Link>
      ))}
    </div>
  );
}
