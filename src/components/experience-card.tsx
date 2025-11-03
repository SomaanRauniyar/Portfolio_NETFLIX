'use client';

import Image from 'next/image';
import type { Experience } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card } from './ui/card';
import { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface ExperienceCardProps {
  experience: Experience;
  onCardClick: () => void;
}

export function ExperienceCard({ experience, onCardClick }: ExperienceCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [currentMediaIndex, setCurrentMediaIndex] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const primaryImage = PlaceHolderImages.find((p) => p.id === experience.imageId);
  const mediaImages = experience.media
    ? experience.media
        .map(item => PlaceHolderImages.find(p => p.id === item.id))
        .filter(Boolean)
    : [];

  const allImages = primaryImage ? [primaryImage, ...mediaImages] : mediaImages;

  useEffect(() => {
    if (isHovered && allImages.length > 1) {
      timerRef.current = setInterval(() => {
        setCurrentMediaIndex(prevIndex => (prevIndex + 1) % allImages.length);
      }, 1500);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
      setCurrentMediaIndex(0);
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isHovered, allImages.length]);

  const handleCardClick = (e: React.MouseEvent<HTMLDivElement>) => {
    // Stop propagation to prevent nested click handlers from firing.
    e.stopPropagation(); 
    onCardClick();
  };

  return (
    <div 
        className="relative cursor-pointer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={handleCardClick}
    >
        <motion.div
            className="absolute -inset-4 z-20"
            animate={{ scale: isHovered ? 1.2 : 1 }}
            transition={{ duration: 0.3 }}
        >
            <Card className="relative group/card flex flex-col h-full bg-card overflow-hidden border-2 border-transparent hover:border-primary transition-colors duration-300 shadow-lg">
              <div className="relative aspect-video overflow-hidden">
                <AnimatePresence>
                  {allImages.map((image, index) =>
                    currentMediaIndex === index && image ? (
                      <motion.div
                        key={image.id}
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -50 }}
                        transition={{ duration: 0.5 }}
                        className="absolute inset-0"
                      >
                        <Image
                          src={image.imageUrl}
                          alt={experience.title}
                          fill
                          className="object-cover"
                          data-ai-hint={image.imageHint}
                        />
                      </motion.div>
                    ) : null
                  )}
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              </div>

              <div className="p-4 flex flex-col justify-between flex-grow bg-card">
                <div>
                  <h3 className="font-headline text-md font-bold text-white truncate">{experience.title}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{experience.duration}</p>
                </div>
                <div className="mt-2">
                    <p className="text-sm font-bold text-primary">{experience.keyMetric}</p>
                </div>
              </div>
            </Card>
        </motion.div>

        {/* Placeholder for layout spacing */}
        <Card className="flex flex-col h-full bg-card overflow-hidden invisible">
            <div className="relative aspect-video"></div>
            <div className="p-4 flex flex-col justify-between flex-grow">
                <div>
                  <h3 className="font-headline text-md font-bold truncate">{experience.title}</h3>
                  <p className="text-xs mt-1">{experience.duration}</p>
                </div>
                <div className="mt-2">
                    <p className="text-sm font-bold">{experience.keyMetric}</p>
                </div>
            </div>
        </Card>
    </div>
  );
}
