import Text from '../atoms/Text.jsx';
import SkillButton from './SkillButton.jsx';
// One row in the Skills section: category title on the left, its technology pills on the right
// (stacked on mobile). Styled by the global .skillgroup and .s-tools rules.
// tools: [{ name, icon? }], where icon is a file name in /images/skills without ".svg".
// note (optional): small muted caption shown under the pills.
export default function SkillGroup({ title, tools, note }) {
  return (
    <div className="skillgroup">
      <Text variant="groupTitle">{title}</Text>
      <div>
        <div className="s-tools">
          {tools.map(t => <SkillButton key={t.name} name={t.name} icon={t.icon} />)}
        </div>
        {note && <p className="s-note">{note}</p>}
      </div>
    </div>
  );
}
