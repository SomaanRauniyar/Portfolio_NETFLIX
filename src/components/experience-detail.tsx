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
import { PlaceHolderImages, type ImagePlaceholder } from '@/lib/placeholder-images';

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
  // Correctly and robustly get all unique image objects for the carousel.
  const allImageIds = [experience.imageId, ...(experience.media?.map(m => m.id) || [])];
  const uniqueImages: ImagePlaceholder[] = Array.from(new Set(allImageIds))
    .map(id => PlaceHolderImages.find(img => img.id === id))
    .filter((img): img is ImagePlaceholder => !!img);

  // Function to convert markdown-like bold to HTML bold
  const formatDetails = (details: string) => {
    return details.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br />');
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl bg-card border-border text-foreground p-0">
        <div className="grid md:grid-cols-10 h-[600px]">
            {/* Right Column (Image Carousel) */}
            <div className="relative md:col-span-4 h-64 md:h-full min-h-[300px] bg-muted">
                {uniqueImages.length > 0 ? (
                    <Carousel className="w-full h-full">
                    <CarouselContent className='h-full'>
                        {uniqueImages.map((image, index) => (
                        <CarouselItem key={image.id || index} className='h-full'>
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
                ) : (
                    <div className="flex items-center justify-center h-full text-muted-foreground">
                        <p>No images available</p>
                    </div>
                )}
            </div>

            {/* Left Column (Text Content) */}
            <div className="md:col-span-6 flex flex-col p-6 overflow-y-auto">
                <DialogHeader className="text-left">
                    <DialogTitle className="font-headline text-2xl text-primary">{experience.title}</DialogTitle>
                    <p className="text-sm text-muted-foreground">{experience.duration}</p>
                </DialogHeader>

                <div className="my-4 text-base font-bold text-accent uppercase tracking-wider">
                  {experience.keyMetric}
                </div>

                <div 
                  className="my-4 text-sm text-foreground prose prose-invert prose-sm" 
                  dangerouslySetInnerHTML={{ __html: formatDetails(experience.details) }} 
                />
                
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
