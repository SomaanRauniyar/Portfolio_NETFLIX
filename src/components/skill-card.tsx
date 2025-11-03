import { Card } from './ui/card';
import type { Skill } from '@/lib/skills';

interface SkillCardProps {
  skill: Skill;
}

export function SkillCard({ skill }: SkillCardProps) {
  const Icon = skill.icon;
  return (
    <Card className="aspect-[3/4] relative group/card flex flex-col justify-center items-center bg-card overflow-hidden border-2 border-transparent hover:border-primary transition-all duration-300 transform hover:scale-105 hover:z-10">
       <div className="absolute inset-0 bg-gradient-to-br from-black/20 via-black/50 to-black/80 z-0"/>
       <div className="relative z-10 flex flex-col items-center justify-center p-4 text-center">
            <Icon className="w-16 h-16 text-white transition-transform duration-300 group-hover/card:scale-110 group-hover/card:text-primary" />
            <h4 className="mt-4 text-lg font-bold text-foreground transition-colors duration-300 group-hover/card:text-white">{skill.name}</h4>
       </div>
    </Card>
  );
}
