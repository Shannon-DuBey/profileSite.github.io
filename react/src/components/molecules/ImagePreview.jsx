// Large preview image for a project. Styled by the global .case__shot rules (16:9 crop, rounded,
// shadow, hover zoom). Decorative (alt=""), because the project title sits next to it.
// Pass `href` to make the image clickable; it stays out of the tab order since the info card has the real link.
export default function ImagePreview({ src, alt = '', href }) {
  const img = <img src={src} alt={alt} loading="lazy" width="1600" height="900" />;
  if (!href) return <div className="case__shot">{img}</div>;
  return <a className="case__shot" href={href} tabIndex={-1} aria-hidden="true">{img}</a>;
}
