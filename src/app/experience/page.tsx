'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Calendar, ExternalLink, Paperclip } from 'lucide-react';

import { experiences } from '@/lib/data';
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
import { ScrollArea } from '@/components/ui/scroll-area';
import { ExperienceTimeline } from '@/components/experience-timeline';
import { projects } from '@/lib/data';

export default function ExperiencePage() {
  const [selectedExperience, setSelectedExperience] =
    useState<Experience | null>(null);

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

  const backgroundProjects = projects.slice(0, 5);
  const projectImages = backgroundProjects.map(p => PlaceHolderImages.find(img => img.id === p.imageId)).filter(Boolean);


  return (
    <>
      <div className="relative overflow-hidden flex flex-col items-center justify-center py-24 min-h-[calc(100vh-10rem)]">
        {/* Background Collage */}
        <div className="absolute inset-0 w-full h-full z-0">
          <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-7 gap-4 p-4 transform -rotate-12 scale-150 opacity-20">
            {projectImages.map((image, index) => (
              image && <div key={index} className="aspect-w-2 aspect-h-3 relative rounded-lg overflow-hidden">
                <Image
                  src={image.imageUrl}
                  alt={image.description}
                  fill
                  className="object-cover"
                  data-ai-hint={image.imageHint}
                />
              </div>
            ))}
             {projectImages.map((image, index) => (
              image && <div key={`dup-${index}`} className="aspect-w-2 aspect-h-3 relative rounded-lg overflow-hidden">
                <Image
                  src={image.imageUrl}
                  alt={image.description}
                  fill
                  className="object-cover"
                  data-ai-hint={image.imageHint}
                />
              </div>
            ))}
          </div>
          <div className="absolute inset-0 bg-background/90"></div>
        </div>
        
        <div className="container relative z-10 text-center mb-16">
          <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl text-white/90">
            THE DATA SCIENTIST'S PATH:
            <span className="block text-3xl text-primary/80 mt-2">Quantifiable Impact</span>
          </h1>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
            A chronological journey through my key milestones and achievements. Click any point for details.
          </p>
        </div>
        <div className="container mx-auto px-4 md:px-0 relative z-10 w-full">
          <ExperienceTimeline experiences={experiences} onNodeClick={handleNodeClick} />
        </div>
      </div>

      <Dialog
        open={!!selectedExperience}
        onOpenChange={(isOpen) => !isOpen && handleCloseModal()}
      >
        <DialogContent className="max-w-3xl h-[90vh] flex flex-col bg-card/90 backdrop-blur-sm">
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
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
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
            {selectedExperience?.keyMetric && (
              <div className="bg-primary/20 border border-primary/50 text-primary py-2 px-4 rounded-lg text-center font-bold font-headline text-lg mb-4">
                {selectedExperience.keyMetric}
              </div>
            )}
          </DialogHeader>
          <ScrollArea className="flex-grow pr-6 -mr-6">
            <div
              className="prose prose-invert prose-p:text-muted-foreground max-w-none"
              dangerouslySetInnerHTML={{ __html: selectedExperience?.details ?? '' }}
            />

            {selectedExperience?.tags && selectedExperience.tags.length > 0 && (
              <div className="my-6">
                <h4 className="font-headline text-xl font-semibold mb-4 text-white">
                  Key Technologies
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedExperience.tags.map((tag) => (
                    <span key={tag} className="bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-sm">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {selectedExperienceMedia && selectedExperienceMedia.length > 0 && (
              <div className="my-6">
                <h4 className="font-headline text-xl font-semibold mb-4 text-white">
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
                  <h4 className="font-headline text-xl font-semibold mb-4 text-white">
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
          </ScrollArea>
        </DialogContent>
      </Dialog>
    </>
  );
}
