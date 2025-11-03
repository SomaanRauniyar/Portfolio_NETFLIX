'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Calendar, ExternalLink, Paperclip } from 'lucide-react';

import type { Experience } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Card, CardContent } from '@/components/ui/card';

interface ExperienceCarouselProps {
  experiences: Experience[];
}

const CatPaw = ({ isVisible }: { isVisible: boolean }) => (
  <div
    className={cn(
      'absolute -bottom-8 w-24 h-24 text-white transition-transform duration-300 ease-out pointer-events-none -right-4 rotate-[60deg]',
      isVisible ? 'translate-y-0' : 'translate-y-full'
    )}
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      fill="currentColor"
    >
      <path d="M57.5,76c-3.2,0-5.8,2.6-5.8,5.8s2.6,5.8,5.8,5.8s5.8-2.6,5.8-5.8S60.7,76,57.5,76z" />
      <path d="M74.2,69.2c-3.2,0-5.8,2.6-5.8,5.8s2.6,5.8,5.8,5.8s5.8-2.6,5.8-5.8S77.4,69.2,74.2,69.2z" />
      <path d="M85.8,51.7c-3.2,0-5.8,2.6-5.8,5.8s2.6,5.8,5.8,5.8s5.8-2.6,5.8-5.8S89,51.7,85.8,51.7z" />
      <path d="M90,30.8c-3.2,0-5.8,2.6-5.8,5.8s2.6,5.8,5.8,5.8s5.8-2.6,5.8-5.8S93.2,30.8,90,30.8z" />
      <path d="M83.8,88.9c-16.1,9.3-36.4,3.8-45.6-12.3c-2.3-4-3.9-8.3-4.7-12.9c-3.3-19.1,6.5-38.1,25.6-41.4c19.1-3.3,38.1,6.5,41.4,25.6c0.8,4.6,0.8,9.3,0,13.9c-0.4,2.5-0.9,4.9-1.5,7.2C96,73.8,91.2,83.4,83.8,88.9z" />
    </svg>
  </div>
);

export function ExperienceCarousel({ experiences }: ExperienceCarouselProps) {
  const [selectedExperience, setSelectedExperience] =
    useState<Experience | null>(null);
  const [hoveredExperience, setHoveredExperience] = useState<string | null>(
    null
  );

  const handleNodeClick = (experience: Experience) => {
    setSelectedExperience(experience);
  };

  const handleCloseModal = () => {
    setSelectedExperience(null);
  };

  const selectedExperienceImage = selectedExperience?.imageId
    ? PlaceHolderImages.find((p) => p.id === selectedExperience.imageId)
    : null;
  const selectedExperienceMedia = selectedExperience?.media?.map((m) => ({
    ...m,
    data: PlaceHolderImages.find((p) => p.id === m.id),
  }));

  return (
    <>
      <Carousel
        opts={{
          align: 'start',
          loop: false,
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-4">
          {experiences.map((experience) => (
            <CarouselItem
              key={experience.id}
              className="pl-4 md:basis-1/2 lg:basis-1/3"
            >
              <div className="p-1">
                <Card
                  className="bg-card p-6 rounded-lg shadow-lg cursor-pointer transition-all duration-300 hover:shadow-primary/20 hover:border-primary/50 border border-transparent hover:-translate-y-1 overflow-hidden h-full"
                  onClick={() => handleNodeClick(experience)}
                  onMouseEnter={() => setHoveredExperience(experience.id)}
                  onMouseLeave={() => setHoveredExperience(null)}
                >
                  <CardContent className="p-0">
                    <Badge variant="outline" className="mb-2">
                      {experience.year}
                    </Badge>
                    <h3 className="text-xl font-headline font-bold text-foreground">
                      {experience.title}
                    </h3>
                    <p className="text-muted-foreground mt-2">
                      {experience.description}
                    </p>
                    <CatPaw isVisible={hoveredExperience === experience.id} />
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="absolute left-[-1.5rem] top-1/2 -translate-y-1/2 hidden md:flex" />
        <CarouselNext className="absolute right-[-1.5rem] top-1/2 -translate-y-1/2 hidden md:flex" />
      </Carousel>

      <Dialog
        open={!!selectedExperience}
        onOpenChange={(isOpen) => !isOpen && handleCloseModal()}
      >
        <DialogContent className="max-w-3xl h-[90vh] flex flex-col">
          <DialogHeader>
            {selectedExperienceImage && (
              <div className="relative w-full h-64 rounded-t-lg overflow-hidden mb-4">
                <Image
                  src={selectedExperienceImage.imageUrl}
                  alt={selectedExperienceImage.description}
                  fill
                  className="object-cover"
                  data-ai-hint={selectedExperienceImage.imageHint}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <DialogTitle className="text-3xl font-headline text-white">
                    {selectedExperience?.title}
                  </DialogTitle>
                  <DialogDescription className="text-gray-300">
                    <Calendar className="inline-block w-4 h-4 mr-2" />
                    {selectedExperience?.duration}
                  </DialogDescription>
                </div>
              </div>
            )}
          </DialogHeader>
          <ScrollArea className="flex-grow pr-6 -mr-6">
            <div className="prose prose-invert prose-p:text-muted-foreground max-w-none">
              <p className="text-lg">{selectedExperience?.details}</p>

              {selectedExperienceMedia && selectedExperienceMedia.length > 0 && (
                <div className="my-6">
                  <h4 className="font-headline text-xl font-semibold mb-4">
                    Media
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {selectedExperienceMedia.map(
                      (media, index) =>
                        media.data && (
                          <div
                            key={index}
                            className="relative aspect-video rounded-lg overflow-hidden"
                          >
                            <Image
                              src={media.data.imageUrl}
                              alt={media.data.description}
                              fill
                              className="object-cover"
                              data-ai-hint={media.data.imageHint}
                            />
                          </div>
                        )
                    )}
                  </div>
                </div>
              )}

              {selectedExperience?.links &&
                selectedExperience.links.length > 0 && (
                  <div className="my-6">
                    <h4 className="font-headline text-xl font-semibold mb-4">
                      Related Links
                    </h4>
                    <div className="flex flex-col space-y-2">
                      {selectedExperience.links.map((link, index) => (
                        <Button
                          key={index}
                          variant="outline"
                          asChild
                          className="justify-start"
                        >
                          <Link href={link.url} target="_blank">
                            <Paperclip className="mr-2 h-4 w-4" />
                            {link.label}
                            <ExternalLink className="ml-auto h-4 w-4 text-muted-foreground" />
                          </Link>
                        </Button>
                      ))}
                    </div>
                  </div>
                )}
            </div>
          </ScrollArea>
        </DialogContent>
      </Dialog>
    </>
  );
}
