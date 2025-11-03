import Image from 'next/image';
import type { Experience } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { motion } from 'framer-motion';

interface ExperienceCardProps {
  experience: Experience;
}

export function ExperienceCard({ experience }: ExperienceCardProps) {
  const image = PlaceHolderImages.find((p) => p.id === experience.imageId);
  const colorMap = {
    blue: 'border-blue-500',
    gold: 'border-yellow-500',
    green: 'border-green-500',
  };

  return (
    <Card className="relative group/card flex flex-col h-full bg-card overflow-hidden border-2 border-transparent hover:border-primary transition-all duration-300 transform hover:scale-105">
      {image && (
        <div className="relative aspect-video overflow-hidden">
          <Image
            src={image.imageUrl}
            alt={experience.title}
            fill
            className="object-cover transition-transform duration-300 group-hover/card:scale-110"
            data-ai-hint={image.imageHint}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
        </div>
      )}

      <div className="p-4 flex flex-col justify-between flex-grow">
        <div>
          <h3 className="font-headline text-md font-bold text-white truncate">{experience.title}</h3>
          <p className="text-xs text-muted-foreground mt-1 mb-2 line-clamp-2">{experience.description}</p>
        </div>
        <div className="flex flex-wrap gap-1 mt-auto">
          <Badge variant="secondary" className="text-xs">{experience.keyMetric}</Badge>
        </div>
      </div>

       <div className="absolute top-2 right-2">
            <div className={`w-3 h-3 rounded-full ${experience.color === 'gold' ? 'bg-yellow-400' : experience.color === 'green' ? 'bg-green-400' : 'bg-blue-400'}`}></div>
       </div>
    </Card>
  );
}
