import { ExperienceTimeline } from '@/components/experience-timeline';
import { experiences } from '@/lib/data';

export default function ExperiencePage() {
  return (
    <div className="container py-12 md:py-24">
      <div className="text-center mb-16">
        <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl">
          My Professional Journey
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          A chronological storyboard of my career, from academia to industry projects. Click on any event to see the details.
        </p>
      </div>
      
      <ExperienceTimeline experiences={experiences} />
    </div>
  );
}
