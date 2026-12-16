import { img, profile, about } from '../../data/site.js';
// Picture shown in the About section. The file comes from about.image in data/site.json (default avatar.svg,
// the placeholder, which is still in /images so it can come back). The default style is the global .about__img
// rules (4:5 crop, rounded corners, border, shadow). about.imageStyle "figure" shows a tall cut-out without them.
export default function ProfileImage({ src = img(about.image || 'avatar.svg'), alt = `${about.imageAltPrefix}${profile.name}` }) {
  const figure = about.imageStyle === 'figure';
  return (
    <img className={`about__img${figure ? ' about__img--figure' : ''}`} src={src} alt={alt}
      width={figure ? 398 : 400} height={figure ? 800 : 400} loading="lazy" />
  );
}
