import useReveal from '../../hooks/useReveal.js';
import Text from '../atoms/Text.jsx';
import TechChips from '../molecules/TechChips.jsx';
// Card with a heading and a row of chips (Industries).
export default function TagCard({ title, tags }) {
  const ref = useReveal();
  return (
    <div className="card" ref={ref}>
      <Text variant="cardTitle">{title}</Text>
      <TechChips tags={tags} />
    </div>
  );
}
