import { img, projects } from '../../data/site.js';
import useReveal from '../../hooks/useReveal.js';
import ImagePreview from '../molecules/ImagePreview.jsx';
import ProjectInfo from '../organisms/ProjectInfo.jsx';
import SectionHeader from '../molecules/SectionHeader.jsx';
// Two columns per project: image preview on one side, info card on the other.
// The global .case styles alternate the sides on desktop and stack them on mobile.
function Case({ p }) {
  const ref = useReveal();
  return (
    <article className="case" ref={ref}>
      <ImagePreview src={img(p.image)} href={p.href} />
      <ProjectInfo project={p} linkLabel={projects.viewLabel} />
    </article>
  );
}
export default function Projects() {
  return (
    <section id="work" className="section">
      <div className="container">
        <SectionHeader label={projects.label} headline={projects.headline} />
        <div className="cases">
          {projects.items.map(p => <Case p={p} key={p.title} />)}
        </div>
      </div>
    </section>
  );
}
