import { Card } from './ui/card';
import type { Skill } from '@/lib/skills';

interface SkillCardProps extends React.HTMLAttributes<HTMLDivElement> {
  skill: Skill;
}

export function SkillCard({ skill, ...props }: SkillCardProps) {
  const Icon = skill.icon;
  return (
    <div className="hexagon" {...props}>
      <div className='hexagon-content'>
        <Icon className="w-10 h-10 md:w-12 md:h-12 text-primary mb-2 transition-transform duration-300 group-hover:scale-110" />
        <h4 className="text-sm md:text-base font-semibold text-foreground">{skill.name}</h4>
      </div>
    </div>
  );
}
