'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Calendar, ExternalLink, Paperclip } from 'lucide-react';

import { experiences } from '@/lib/data';
import ExperienceBackground from '@/components/experience-background';
import { ExperienceTimeline3D } from '@/components/experience-timeline-3d';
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

  return (
    <>
      <div className="relative overflow-hidden h-[calc(100vh-10rem)]">
        <div className="absolute inset-0 z-0 opacity-50">
          <ExperienceBackground />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/90 to-background" />
        </div>
        <div className="relative z-10 container h-full flex flex-col justify-center items-center text-center">
           <div className="mb-8">
            <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl text-white/90">
                THE DATA SCIENTIST'S PATH: 
                <span className="block text-3xl text-primary/80 mt-2">Quantifiable Impact</span>
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
              An interactive journey through my key milestones and achievements. Hover for stats, click for details.
            </p>
          </div>
          <div className="w-full h-[500px]">
            <ExperienceTimeline3D experiences={experiences} onNodeClick={handleNodeClick} />
          </div>
        </div>
      </div>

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
                <div className="bg-primary/10 border border-primary/50 text-primary py-2 px-4 rounded-lg text-center font-bold font-headline text-lg mb-4">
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
