import Text from '../atoms/Text.jsx';
// Heading button that opens and closes a panel. On desktop it looks like plain heading text;
// on mobile the global .job__toggle rules make it a full-width tap target with a chevron.
// Props:
//   expanded    whether the panel is open
//   controls    id of the panel it opens (for aria-controls)
//   onToggle    click handler
//   showLabel / hideLabel   screen reader hint, e.g. "Show details" / "Hide details"
//   children    the visible heading content
export default function AccordionToggle({ expanded, controls, onToggle, showLabel, hideLabel, children }) {
  return (
    <button type="button" className="job__toggle" aria-expanded={expanded} aria-controls={controls} onClick={onToggle}>
      <span>{children}</span>
      <span className="job__chev" aria-hidden="true"></span>
      <Text variant="srOnly">{expanded ? hideLabel : showLabel}</Text>
    </button>
  );
}
