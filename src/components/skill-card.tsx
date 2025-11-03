import { Card } from './ui/card';
import type { Skill } from '@/lib/skills';

interface SkillCardProps {
  skill: Skill;
}

export function SkillCard({ skill }: SkillCardProps) {
  const Icon = skill.icon;
  return (
    <Card className="p-4 flex flex-col items-center justify-center text-center bg-card hover:bg-card/80 transition-colors aspect-square">
      <Icon className="w-10 h-10 text-primary mb-2" />
      <h4 className="text-sm font-semibold text-foreground">{skill.name}</h4>
    </Card>
  );
}
