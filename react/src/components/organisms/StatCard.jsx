import useReveal from '../../hooks/useReveal.js';
import Text from '../atoms/Text.jsx';
// Card with a heading and a row of big figures, each with a short label (Impact).
// items: [{ value: '94%', label: 'test coverage, up from 0' }]
export default function StatCard({ title, items }) {
  const ref = useReveal();
  return (
    <div className="card" ref={ref}>
      <Text variant="cardTitle">{title}</Text>
      <ul className="stats">
        {items.map(i => (
          <li className="stat" key={i.label}><strong>{i.value}</strong><span>{i.label}</span></li>
        ))}
      </ul>
    </div>
  );
}
