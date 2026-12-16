// Compact grid of short facts: a bold label with a few words under it (Leadership, Education, How I work).
// items: [{ title, sub, meta? }]. columns: 2 for two columns; the default is four.
export default function FactGrid({ items, columns }) {
  return (
    <ul className={columns === 2 ? 'facts facts--2' : 'facts'}>
      {items.map(i => (
        <li className="fact" key={i.title}><strong>{i.title}</strong><span>{i.sub}</span>{i.meta && <span className="muted">{i.meta}</span>}</li>
      ))}
    </ul>
  );
}
