// Small uppercase section title with the rule line after it (e.g. "About ———").
// The line is drawn by the global .section__label::after style, so text and line
// always render together. Inside .contact the global styles add a line before it too.
export default function SectionLabel({ children }) {
  return <p className="section__label">{children}</p>;
}
