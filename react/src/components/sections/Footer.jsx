import { profile, footer, myPath, myPathUrl } from '../../data/site.js';

// Scroll to the top without adding a "#top" history entry, so the browser Back button still
// goes to the previous page. The href stays as a fallback; scroll speed follows the CSS
// scroll-behavior (smooth, or instant for reduced motion).
function scrollToTop(e) {
  e.preventDefault();
  window.scrollTo({ top: 0 });
}
export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        {myPath && <a href={myPathUrl}>{myPath.links.footer}</a>}
        <a href="#top" onClick={scrollToTop}>{footer.backToTop}</a>
      </div>
    </footer>
  );
}
