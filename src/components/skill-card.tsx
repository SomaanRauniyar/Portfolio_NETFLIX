import Image from 'next/image';
import { Card } from './ui/card';
import type { Skill } from '@/lib/skills';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface SkillCardProps {
  skill: Skill;
}

export function SkillCard({ skill }: SkillCardProps) {
  const image = PlaceHolderImages.find((p) => p.id === skill.imageId);

  return (
    <Card className="aspect-[2/3] relative group/card flex flex-col justify-end bg-card overflow-hidden border-2 border-transparent hover:border-primary transition-all duration-300 transform hover:scale-105 hover:z-10">
      {image && (
         <Image
            src={image.imageUrl}
            alt={skill.name}
            fill
            className="object-cover transition-transform duration-300 group-hover/card:scale-110"
            data-ai-hint={image.imageHint}
        />
      )}
       <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent z-0"/>
       <div className="relative z-10 p-4 text-center">
            <h4 className="text-lg font-bold text-white transition-colors duration-300 group-hover/card:text-primary">{skill.name}</h4>
       </div>
    </Card>
  );
}
