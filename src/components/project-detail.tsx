'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from './ui/button';
import { Github, PlayCircle, FileText } from 'lucide-react';
import type { Project } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from './ui/badge';

interface ProjectDetailProps {
  project: Project;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

export function ProjectDetail({
  project,
  isOpen,
  onOpenChange,
}: ProjectDetailProps) {
  const image = PlaceHolderImages.find((p) => p.id === project.imageId);

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl bg-card border-border text-foreground p-0">
        <div className="grid md:grid-cols-2">
          <div className="relative h-64 md:h-full min-h-[300px]">
            {image && (
              <Image
                src={image.imageUrl}
                alt={project.title}
                fill
                className="object-cover rounded-t-lg md:rounded-l-lg md:rounded-t-none"
                data-ai-hint={image.imageHint}
              />
            )}
          </div>

          <div className="flex flex-col p-6">
            <DialogHeader>
              <DialogTitle className="font-headline text-2xl text-primary">{project.title}</DialogTitle>
            </DialogHeader>

            <div className="my-4 text-sm text-foreground overflow-y-auto max-h-[200px] pr-2">
                <p>{project.description}</p>
            </div>
            
            <div className="mt-auto pt-4 border-t border-border">
                {project.tags && (
                    <div className="flex flex-wrap gap-2 mb-4">
                        {project.tags.map(tag => (
                            <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>
                        ))}
                    </div>
                )}
                <div className="flex flex-col sm:flex-row gap-2">
                    {project.liveUrl && project.liveUrl !== '#' && (
                         <Button asChild size="sm">
                            <Link href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                                <PlayCircle className="mr-2 h-4 w-4" />
                                View Live
                            </Link>
                        </Button>
                    )}
                    <Button asChild variant="outline" size="sm">
                        <Link href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        <Github className="mr-2 h-4 w-4" />
                        GitHub
                        </Link>
                    </Button>
                    {project.presentationUrl && project.presentationUrl !== '#' && (
                        <Button asChild variant="outline" size="sm">
                            <Link href={project.presentationUrl} target="_blank" rel="noopener noreferrer">
                                <FileText className="mr-2 h-4 w-4" />
                                Presentation
                            </Link>
                        </Button>
                    )}
                </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
