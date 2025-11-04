'use client';
import Image from 'next/image';
import { useState } from 'react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Dialog, DialogContent } from '@/components/ui/dialog';

// Define which images to show in the gallery
const galleryImageIds = [
  'exp-tgbh-team',
  'exp-tgbh-certificate',
  'exp-tgbh-slide',
  'exp-hdfc-letter',
  'exp-hackrush-cert',
  'exp-aerospanza-award',
  'exp-srm-campus',
  'project-geomad',
  'project-datainsight-pro',
  'project-hackathon-healthcare'
];

const galleryImages = PlaceHolderImages.filter(img => galleryImageIds.includes(img.id));

export default function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <div className="container py-12 md:py-24">
      <div className="text-center mb-12">
        <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl text-white">
          Gallery
        </h1>
        <p className="mt-2 max-w-2xl mx-auto text-lg text-muted-foreground">
          A visual journey through projects, events, and achievements.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {galleryImages.map((image) => (
          <div
            key={image.id}
            className="group relative aspect-square cursor-pointer overflow-hidden rounded-lg"
            onClick={() => setSelectedImage(image.imageUrl)}
          >
            <Image
              src={image.imageUrl}
              alt={image.description}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-110"
              data-ai-hint={image.imageHint}
            />
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <p className="text-white text-center p-2">{image.description}</p>
            </div>
          </div>
        ))}
      </div>

      {selectedImage && (
        <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
          <DialogContent className="max-w-4xl h-[80vh] p-0 bg-transparent border-0">
            <div className="relative w-full h-full">
              <Image 
                src={selectedImage} 
                alt="Selected gallery image" 
                fill 
                className="object-contain"
              />
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
