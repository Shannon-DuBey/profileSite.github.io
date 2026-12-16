import Text from '../atoms/Text.jsx';
import Link from '../atoms/Link.jsx';
import TechChips from '../molecules/TechChips.jsx';
// Text block with a project's details: date, title, tagline, description, technology pills and a link.
// `project.href` may be a web/app store URL, a PDF or a PowerPoint file (see atoms/Link.jsx).
export default function ProjectInfo({ project, linkLabel }) {
  return (
    <div className="case__body">
      <Text variant="date">{project.date}</Text>
      <Text variant="title">{project.title}</Text>
      <Text variant="tagline">{project.tagline}</Text>
      <Text variant="description">{project.description}</Text>
      <TechChips tags={project.tags} />
      <Link href={project.href}>{linkLabel}</Link>
    </div>
  );
}
