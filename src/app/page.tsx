import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Github } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { ProjectCard } from '@/components/project-card';
import { projects } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import ThreeBackground from '@/components/three-background';

const featuredProjects = projects.slice(0, 4);
const heroImage = PlaceHolderImages.find(p => p.id === 'hero-image');

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <section className="relative w-full h-[80vh] min-h-[600px] flex items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ThreeBackground />
          {heroImage && (
             <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                fill
                className="object-cover opacity-10"
                data-ai-hint={heroImage.imageHint}
                priority
             />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
        </div>
        <div className="relative z-10 container px-4 md:px-6">
          <div className="max-w-3xl mx-auto">
            <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl bg-clip-text text-transparent bg-gradient-to-br from-gray-200 via-gray-300 to-gray-400">
              Data Scientist: The Journey
            </h1>
            <p className="mt-4 text-lg text-muted-foreground md:text-xl">
              Exploring the frontiers of data, one project at a time. Discover my work, from machine learning models to interactive data visualizations.
            </p>
            <div className="mt-8">
              <Button asChild size="lg">
                <Link href="/projects">
                  Explore Projects <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <div className="container py-12 md:py-24 space-y-16">
        <section id="featured-projects">
          <h2 className="font-headline text-3xl font-bold tracking-tight mb-8">
            Featured Projects
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>

        <section id="github-archive">
          <h2 className="font-headline text-3xl font-bold tracking-tight mb-8">
            GitHub Archive
          </h2>
          <Link href="https://github.com/SomaanRauniyar" target="_blank" rel="noopener noreferrer" className="block group">
            <div className="relative p-8 rounded-lg overflow-hidden bg-card border hover:border-primary transition-all duration-300 transform hover:scale-[1.02] hover:shadow-2xl hover:shadow-primary/20">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <Github className="w-16 h-16 text-primary" />
                <div className="text-center md:text-left">
                  <h3 className="font-headline text-2xl font-bold">
                    Explore My Code
                  </h3>
                  <p className="text-muted-foreground mt-2 max-w-lg">
                    Dive into my complete GitHub repository to see all my projects, contributions, and coding activity.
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
