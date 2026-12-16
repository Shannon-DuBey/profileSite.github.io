import SmallLogo from '../atoms/SmallLogo.jsx';
import Text from '../atoms/Text.jsx';
// One technology in a skill group: logo + label, or label only when there is no logo.
// Pill styled by the global .s-tool rules.
export default function SkillButton({ name, icon }) {
  return (
    <span className={icon ? 's-tool' : 's-tool s-tool--text'}>
      {icon && <SmallLogo name={icon} />}
      <Text variant="label">{name}</Text>
    </span>
  );
}
