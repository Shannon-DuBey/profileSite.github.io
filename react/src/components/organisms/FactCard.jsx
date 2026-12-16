import useReveal from '../../hooks/useReveal.js';
import Text from '../atoms/Text.jsx';
import FactGrid from '../molecules/FactGrid.jsx';
// Card with a heading and a FactGrid (Leadership, Education).
// columns: 2 for a two-column card (Education); the default is four (Leadership).
export default function FactCard({ title, items, columns }) {
  const ref = useReveal();
  return (
    <div className="card" ref={ref}>
      <Text variant="cardTitle">{title}</Text>
      <FactGrid items={items} columns={columns} />
    </div>
  );
}
