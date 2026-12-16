// Link for anything the site points to. Behavior is picked from the URL:
//   web page or app store   http(s) URL        opens in a new tab
//   PDF                     .pdf               opens in a new tab (the browser's PDF viewer)
//   PowerPoint / Keynote    .ppt .pptx .key    downloads, since browsers can't preview them
//   same-page or relative   "#", "/docs/x"     normal link
// Props:
//   className  defaults to the call-to-action style (.case__go); pass another class for plain links
//   arrow      show the trailing arrow (↓ for downloads, → otherwise). Default true
//   download   force (true) or prevent (false) a download, overriding the URL check
const DOWNLOAD = /\.(pptx?|key)(\?.*)?$/i;
const NEW_TAB = /\.pdf(\?.*)?$|^https?:\/\//i;
export default function Link({ href, children, className = 'case__go', arrow = true, download, ...rest }) {
  const isDownload = download ?? DOWNLOAD.test(href);
  const newTab = !isDownload && NEW_TAB.test(href);
  const extra = isDownload ? { download: true } : newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {};
  return (
    <a className={className || undefined} href={href} {...extra} {...rest}>
      {children}
      {arrow && <> <span aria-hidden="true">{isDownload ? '↓' : '→'}</span></>}
    </a>
  );
}
