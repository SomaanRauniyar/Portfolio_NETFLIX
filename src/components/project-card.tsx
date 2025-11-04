import Image from 'next/image';
import Link from 'next/link';
import { Github, PlayCircle } from 'lucide-react';
import type { Project } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Card } from './ui/card';

interface ProjectCardProps {
  project: Project;
  onCardClick?: () => void;
}

export function ProjectCard({ project, onCardClick }: ProjectCardProps) {
  const image = PlaceHolderImages.find((p) => p.id === project.imageId);

  const handleCardClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (onCardClick) {
      e.preventDefault();
      e.stopPropagation();
      onCardClick();
    }
  };

  return (
    <div className="project-card-container" onClick={handleCardClick}>
        <Card className="relative group/card flex flex-col h-full bg-card overflow-hidden border-transparent aspect-[2/3]">
            {image && (
            <div className="absolute inset-0 overflow-hidden">
                <Image
                src={image.imageUrl}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-300 group-hover/card:scale-110"
                data-ai-hint={image.imageHint}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            </div>
            )}
        
        <div className="absolute top-0 left-0 w-full h-full p-4 flex flex-col justify-end bg-gradient-to-t from-black/90 to-transparent transition-opacity duration-300 opacity-0 group-hover/card:opacity-100 project-card-details">
            <h3 className="font-headline text-lg font-bold">{project.title}</h3>
            <p className="text-xs text-muted-foreground mt-1 mb-2 line-clamp-2">{project.description}</p>
            <div className="flex flex-wrap gap-1 mb-3">
                {project.tags.slice(0, 3).map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>
                ))}
            </div>
            <div className="flex items-center gap-2">
                <Button asChild size="sm" variant="default" onClick={(e) => e.stopPropagation()}>
                    <Link href={project.liveUrl && project.liveUrl !== '#' ? project.liveUrl : project.githubUrl} target="_blank">
                        <PlayCircle className="mr-2 h-4 w-4" />
                        View
                    </Link>
                </Button>
                <Button asChild size="sm" variant="ghost" onClick={(e) => e.stopPropagation()}>
                    <Link href={project.githubUrl} target="_blank">
                        <Github className="mr-2 h-4 w-4" />
                        Code
                    </Link>
                </Button>
            </div>
        </div>

            <div className="absolute bottom-2 left-4 right-4 transition-opacity duration-300 group-hover/card:opacity-0">
                <h4 className="font-headline text-white text-md truncate">{project.title}</h4>
            </div>
        </Card>
    </div>
  );
}
