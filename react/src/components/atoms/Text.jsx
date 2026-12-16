// Custom styled text for job details, reusable anywhere the same look is needed.
// variant:
//   "role"    job title (inherits the card heading style)
//   "company" muted company name (.job__at)
//   "summary" one-line job summary paragraph (.job__lede)
//   "date"        small uppercase date/category line on a project (.case__no)
//   "title"       project title heading (h3, styled by ".case h3")
//   "tagline"     one-line accent colored tagline (.case__tag)
//   "description" project description paragraph (.case__lede)
//   "cardTitle"   card heading, e.g. "Education" (h3, styled by ".card h3")
//   "entryTitle"  bold first line of a card entry (".entry strong")
//   "entrySub"    second line of a card entry (".entry span")
//   "entryMeta"   small muted detail line of a card entry (.muted)
//   "body"        plain paragraph that inherits its section's styles (e.g. ".contact p")
//   "groupTitle"  heading for a group of items, e.g. a skill category (h3, styled by ".skillgroup h3")
//   "label"       inline label that inherits its parent's styles, e.g. a skill name in its pill
//   "indexTitle"  bold line in the Experience job index (b, styled by ".xp__item b")
//   "indexSub"    small line under it, e.g. "Role Title · YYYY" (styled by ".xp__item span span")
//   "srOnly"      text read by screen readers but visually hidden (.job__sr)
// `as` overrides the element if a variant is needed in a different context.
const variants = {
  role: { tag: 'span', className: '' },
  company: { tag: 'span', className: 'job__at' },
  summary: { tag: 'p', className: 'job__lede' },
  date: { tag: 'p', className: 'case__no' },
  title: { tag: 'h3', className: '' },
  tagline: { tag: 'p', className: 'case__tag' },
  description: { tag: 'p', className: 'case__lede' },
  cardTitle: { tag: 'h3', className: '' },
  entryTitle: { tag: 'strong', className: '' },
  entrySub: { tag: 'span', className: '' },
  entryMeta: { tag: 'span', className: 'muted' },
  body: { tag: 'p', className: '' },
  groupTitle: { tag: 'h3', className: '' },
  label: { tag: 'span', className: '' },
  indexTitle: { tag: 'b', className: '' },
  indexSub: { tag: 'span', className: '' },
  srOnly: { tag: 'span', className: 'job__sr' },
};

export default function Text({ variant = 'role', as, className, children }) {
  const v = variants[variant] || variants.role;
  const Tag = as || v.tag;
  const classes = [v.className, className].filter(Boolean).join(' ') || undefined;
  return <Tag className={classes}>{children}</Tag>;
}
