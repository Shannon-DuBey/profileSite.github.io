// Bulleted list with green dot markers (global .job__points styles).
// Each item is an array of strings; odd-indexed strings render in <strong>,
// e.g. ['Improved ', 'a metric', ' by ', 'XX%', '.'].
export default function BulletList({ items }) {
  return (
    <ul className="job__points">
      {items.map((parts, i) => (
        <li key={i}>{parts.map((p, j) => (j % 2 ? <strong key={j}>{p}</strong> : p))}</li>
      ))}
    </ul>
  );
}
