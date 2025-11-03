import Image from 'next/image';
import Link from 'next/link';
import { Github, ArrowUpRight } from 'lucide-react';
import type { Project } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const image = PlaceHolderImages.find((p) => p.id === project.imageId);

  return (
    <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:border-primary transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20">
      <CardHeader>
        {image && (
          <div className="relative aspect-video mb-4 rounded-md overflow-hidden">
            <Image
              src={image.imageUrl}
              alt={project.title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              data-ai-hint={image.imageHint}
            />
          </div>
        )}
        <CardTitle className="font-headline">{project.title}</CardTitle>
        <CardDescription>{project.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <Badge key={tag} variant="secondary">{tag}</Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter className="flex justify-start gap-2">
        <Button asChild variant="outline">
          <Link href={project.githubUrl} target="_blank">
            <Github />
            GitHub
          </Link>
        </Button>
        {project.liveUrl && project.liveUrl !== '#' && (
          <Button asChild>
            <Link href={project.liveUrl} target="_blank">
              Live Demo
              <ArrowUpRight />
            </Link>
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
