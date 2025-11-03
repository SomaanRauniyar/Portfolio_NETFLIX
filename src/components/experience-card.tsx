import Image from 'next/image';
import type { Experience } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import Link from 'next/link';

interface ExperienceCardProps {
  experience: Experience;
}

export function ExperienceCard({ experience }: ExperienceCardProps) {
  const image = PlaceHolderImages.find((p) => p.id === experience.imageId);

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
          <p className="text-xs text-muted-foreground mt-1">{experience.duration}</p>
        </div>
        <div className="mt-2">
            <p className="text-sm font-bold text-primary">{experience.keyMetric}</p>
        </div>
      </div>
    </Card>
  );
}
