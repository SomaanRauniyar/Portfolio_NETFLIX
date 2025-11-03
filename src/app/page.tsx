import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Github } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { ProjectCarousel } from '@/components/project-carousel';
import { projects } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import ThreeBackground from '@/components/three-background';

const featuredProjects = projects;
const heroImage = PlaceHolderImages.find(p => p.id === 'hero-image');

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <section className="relative w-full h-[90vh] min-h-[700px] flex items-end justify-start text-left overflow-hidden">
        <div className="absolute inset-0 z-0">
          {heroImage && (
             <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                fill
                className="object-cover"
                data-ai-hint={heroImage.imageHint}
                priority
             />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-transparent" />
        </div>
        <div className="relative z-10 container px-4 md:px-6 pb-24 md:pb-32">
          <div className="max-w-2xl">
            <h1 className="font-headline text-5xl font-bold tracking-wider sm:text-6xl md:text-7xl lg:text-8xl uppercase text-primary">
              Data Scientist
            </h1>
            <h2 className="font-headline text-3xl sm:text-4xl text-white tracking-wider mt-2">The Journey</h2>
            <p className="mt-4 text-lg text-muted-foreground md:text-xl max-w-lg">
              Exploring the frontiers of data, one project at a time. Discover my work, from machine learning models to interactive data visualizations.
            </p>
            <div className="mt-8">
              <Button asChild size="lg">
                <Link href="/projects">
                  Explore My Work
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <div className="container py-12 md:py-16 space-y-16">
        <section id="featured-projects">
          <h2 className="font-headline text-3xl font-bold tracking-tight mb-4 text-white">
            Featured Projects
          </h2>
          <ProjectCarousel projects={featuredProjects} />
        </section>

        <section id="github-archive">
          <Link href="https://github.com/SomaanRauniyar" target="_blank" rel="noopener noreferrer" className="block group">
            <div className="relative p-8 rounded-lg overflow-hidden bg-card border hover:border-primary transition-all duration-300 transform hover:scale-[1.02] hover:shadow-2xl hover:shadow-primary/20">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <Github className="w-16 h-16 text-primary" />
                <div className="text-center md:text-left">
                  <h3 className="font-headline text-2xl font-bold">
                    Explore My Code on GitHub
                  </h3>
                  <p className="text-muted-foreground mt-2 max-w-lg">
                    Dive into my complete repository to see all my projects, contributions, and coding activity.
                  </p>
                </div>
                <ArrowRight className="w-8 h-8 text-primary absolute top-4 right-4 transition-transform duration-300 group-hover:translate-x-1" />
              </div>
            </div>
          </Link>
        </section>
      </div>
    </div>
  );
}
