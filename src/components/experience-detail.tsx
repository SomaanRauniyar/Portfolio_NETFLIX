'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Button } from './ui/button';
import { ExternalLink } from 'lucide-react';
import type { Experience } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface ExperienceDetailProps {
  experience: Experience;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

export function ExperienceDetail({
  experience,
  isOpen,
  onOpenChange,
}: ExperienceDetailProps) {
  // Correctly get all image IDs associated with the experience.
  const mediaImageIds = experience.media?.map(m => m.id) || [];
  const allImageIds = [experience.imageId, ...mediaImageIds];

  // Create a unique, ordered list of image objects by finding them in PlaceHolderImages.
  const uniqueImages = Array.from(new Set(allImageIds))
    .map(id => PlaceHolderImages.find(img => img.id === id))
    .filter((img): img is NonNullable<typeof img> => !!img);


  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl bg-card border-border text-foreground p-0">
        <div className="grid md:grid-cols-10">
            <div className="relative md:col-span-4 h-64 md:h-full min-h-[300px]">
                <Carousel className="w-full h-full">
                <CarouselContent className='h-full'>
                    {uniqueImages.map((image, index) => (
                    <CarouselItem key={index} className='h-full'>
                        <div className="relative w-full h-full">
                        <Image
                            src={image.imageUrl}
                            alt={experience.title}
                            fill
                            className="object-cover rounded-t-lg md:rounded-l-lg md:rounded-t-none"
                            data-ai-hint={image.imageHint}
                        />
                        </div>
                    </CarouselItem>
                    ))}
                </CarouselContent>
                {uniqueImages.length > 1 && (
                    <>
                        <CarouselPrevious className="absolute left-2 top-1/2 -translate-y-1/2 z-10" />
                        <CarouselNext className="absolute right-2 top-1/2 -translate-y-1/2 z-10" />
                    </>
                )}
                </Carousel>
            </div>

            <div className="md:col-span-6 flex flex-col p-6">
                <DialogHeader>
                    <DialogTitle className="font-headline text-2xl text-primary">{experience.title}</DialogTitle>
                    <p className="text-sm text-muted-foreground">{experience.duration}</p>
                </DialogHeader>

                <div className="my-4 text-base font-bold text-accent uppercase tracking-wider">
                  {experience.keyMetric}
                </div>

                <div className="my-4 text-sm text-foreground overflow-y-auto max-h-[250px] pr-2 prose prose-invert prose-sm" dangerouslySetInnerHTML={{ __html: experience.details }} />
                
                <div className="mt-auto pt-4 border-t border-border">
                    {experience.tags && (
                        <div className="flex flex-wrap gap-2 mb-4">
                            {experience.tags.map(tag => (
                                <span key={tag} className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded-full">{tag}</span>
                            ))}
                        </div>
                    )}
                    {experience.links && (
                        <div className="flex flex-col gap-2">
                            {experience.links.map(link => (
                            <Button asChild variant="outline" size="sm" key={link.url}>
                                <Link href={link.url} target="_blank" rel="noopener noreferrer">
                                <ExternalLink className="mr-2 h-4 w-4" />
                                {link.label}
                                </Link>

                            </Button>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
