// Section headline text (e.g. "About me", "Tech I work with"). Text only, no decoration.
// Renders an <h2> styled by the global h2 rules; pass className for section-specific styles.
export default function SectionHeadline({ children, className }) {
  return <h2 className={className}>{children}</h2>;
}
