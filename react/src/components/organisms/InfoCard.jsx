import { Fragment } from 'react';
import useReveal from '../../hooks/useReveal.js';
import Text from '../atoms/Text.jsx';
import Divider from '../atoms/Divider.jsx';
import CardEntry from '../molecules/CardEntry.jsx';
// Card with a heading and a list of entries separated by dividers (Education, Awards, Writing).
// No fixed height: the card grows with its entries, and the parent grid stretches every card
// in the row to match the tallest one.
export default function InfoCard({ title, items }) {
  const ref = useReveal();
  return (
    <div className="card" ref={ref}>
      <Text variant="cardTitle">{title}</Text>
      {items.map((item, i) => (
        <Fragment key={i}>
          {i > 0 && <Divider />}
          <CardEntry {...item} />
        </Fragment>
      ))}
    </div>
  );
}
