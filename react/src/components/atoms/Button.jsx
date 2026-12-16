// Primary button styled by the global .btn rules.
// size: "medium" (default) or "small" (adds .btn--small).
// Renders an <a> when `href` is given (links, downloads), otherwise a <button>.
// Other props (download, onClick, target, aria-*) pass straight through.
const sizes = { medium: '', small: 'btn--small' };

export default function Button({ size = 'medium', href, className, children, ...rest }) {
  const classes = ['btn', sizes[size], className].filter(Boolean).join(' ');
  if (href) return <a href={href} className={classes} {...rest}>{children}</a>;
  return <button type="button" className={classes} {...rest}>{children}</button>;
}
