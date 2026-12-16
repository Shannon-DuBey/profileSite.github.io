import { skillIcon } from '../../data/site.js';

// Reusable technology logo, used app wide.
// `name` is the file name in /images/skills without ".svg" (e.g. "react", "github-actions").
// Decorative by default (alt=""), because a text label usually sits next to it.
export default function SmallLogo({ name, alt = '', size = 30, className }) {
  return <img className={className} src={skillIcon(name)} alt={alt} width={size} height={size} />;
}
