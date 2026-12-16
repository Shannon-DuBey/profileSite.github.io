// Thin horizontal rule in the theme's line color (global .divider rules).
// Use it to separate stacked items, e.g. entries in a card. Decorative, so hidden from screen readers.
export default function Divider({ className }) {
  return <hr className={['divider', className].filter(Boolean).join(' ')} aria-hidden="true" />;
}
