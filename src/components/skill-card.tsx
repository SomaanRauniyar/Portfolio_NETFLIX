'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Card } from './ui/card';
import type { Skill } from '@/lib/skills';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';

interface SkillCardProps {
  skill: Skill;
}

export function SkillCard({ skill }: SkillCardProps) {
  const image = PlaceHolderImages.find((p) => p.id === skill.imageId);
  const [isFlipped, setIsFlipped] = useState(false);

  const handleClick = () => {
    setIsFlipped(!isFlipped);
  };

  return (
    <Card 
      className="aspect-[2/3] relative group/card flex flex-col justify-end bg-card overflow-hidden border-2 border-transparent hover:border-primary transition-all duration-300 transform hover:scale-105 hover:z-10 cursor-pointer"
      onClick={handleClick}
    >
      {image && (
         <Image
            src={image.imageUrl}
            alt={skill.name}
            fill
            className={cn(
              "object-cover transition-all duration-500",
              isFlipped ? 'opacity-10' : 'opacity-100'
            )}
            data-ai-hint={image.imageHint}
        />
      )}
      <div className={cn(
        "absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent z-0 transition-all duration-500",
        isFlipped ? 'opacity-0' : 'opacity-100'
      )}/>

      <div className="relative z-10 p-4 text-center">
        <h4 className={cn(
            "text-lg font-bold text-white transition-all duration-500",
            isFlipped ? 'opacity-0' : 'opacity-100'
          )}>
          {skill.name}
        </h4>
      </div>

      <div 
        className={cn(
          "absolute inset-0 z-20 p-4 flex items-center justify-center text-center transition-opacity duration-500",
          isFlipped ? 'opacity-100' : 'opacity-0'
        )}
      >
        <p className="text-sm text-foreground">{skill.description}</p>
      </div>

    </Card>
  );
}
