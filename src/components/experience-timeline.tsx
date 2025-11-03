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

interface ExperienceTimelineProps {
  experiences: Experience[];
}

export function ExperienceTimeline({ experiences }: ExperienceTimelineProps) {
  const [selectedExperience, setSelectedExperience] = useState<Experience | null>(null);

  const handleNodeClick = (experience: Experience) => {
    setSelectedExperience(experience);
  };

  const handleCloseModal = () => {
    setSelectedExperience(null);
  };
  
  const selectedExperienceImage = selectedExperience?.imageId ? PlaceHolderImages.find(p => p.id === selectedExperience.imageId) : null;
  const selectedExperienceMedia = selectedExperience?.media?.map(m => ({ ...m, data: PlaceHolderImages.find(p => p.id === m.id) }));

  return (
    <>
      <div className="relative container mx-auto px-6 flex flex-col space-y-8">
        <div className="absolute z-0 w-2 h-full bg-card shadow-md inset-0 left-1/2 -translate-x-1/2"></div>
        {experiences.map((experience, index) => {
          const image = PlaceHolderImages.find(p => p.id === experience.imageId);
          const isRightSide = index % 2 === 0;

          return (
            <div key={experience.id} className="relative flex items-center" style={{ justifyContent: isRightSide ? 'flex-end' : 'flex-start' }}>
              <div className="w-1/2" style={{ paddingRight: isRightSide ? '2rem' : '0', paddingLeft: isRightSide ? '0' : '2rem', textAlign: isRightSide ? 'right' : 'left' }}>
                <div 
                  className="bg-card p-6 rounded-lg shadow-lg cursor-pointer transition-all duration-300 hover:shadow-primary/20 hover:border-primary/50 border border-transparent hover:-translate-y-1"
                  onClick={() => handleNodeClick(experience)}
                >
                  <Badge variant="outline" className="mb-2">{experience.year}</Badge>
                  <h3 className="text-xl font-headline font-bold text-foreground">{experience.title}</h3>
                  <p className="text-muted-foreground mt-2">{experience.description}</p>
                </div>
              </div>
              <div className="absolute w-5 h-5 rounded-full bg-primary z-10 left-1/2 -translate-x-1/2 flex items-center justify-center">
                 <div className="w-3 h-3 bg-background rounded-full"></div>
              </div>
            </div>
          );
        })}
      </div>

      <Dialog open={!!selectedExperience} onOpenChange={(isOpen) => !isOpen && handleCloseModal()}>
        <DialogContent className="max-w-3xl h-[90vh] flex flex-col">
          <DialogHeader>
            {selectedExperienceImage && (
              <div className="relative w-full h-64 rounded-t-lg overflow-hidden mb-4">
                 <Image src={selectedExperienceImage.imageUrl} alt={selectedExperienceImage.description} fill className="object-cover" data-ai-hint={selectedExperienceImage.imageHint} />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                 <div className="absolute bottom-4 left-4">
                    <DialogTitle className="text-3xl font-headline text-white">{selectedExperience?.title}</DialogTitle>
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
                  <h4 className="font-headline text-xl font-semibold mb-4">Media</h4>
                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {selectedExperienceMedia.map((media, index) => media.data && (
                      <div key={index} className="relative aspect-video rounded-lg overflow-hidden">
                        <Image src={media.data.imageUrl} alt={media.data.description} fill className="object-cover" data-ai-hint={media.data.imageHint}/>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {selectedExperience?.links && selectedExperience.links.length > 0 && (
                <div className="my-6">
                  <h4 className="font-headline text-xl font-semibold mb-4">Related Links</h4>
                  <div className="flex flex-col space-y-2">
                    {selectedExperience.links.map((link, index) => (
                      <Button key={index} variant="outline" asChild className="justify-start">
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
