import { Camera } from 'lucide-react';

export default function GalleryPage() {
  return (
    <div className="container flex flex-col items-center justify-center min-h-[calc(100vh-10rem)] text-center py-12">
      <Camera className="w-24 h-24 text-primary mb-8" />
      <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl">
        Gallery
      </h1>
      <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
        This section is coming soon. Stay tuned for a visual collection of my work and inspiration.
      </p>
    </div>
  );
}
