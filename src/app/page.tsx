'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { projects, experiences } from '@/lib/data';
import { ExperienceCard } from '@/components/experience-card';
import { ProjectCard } from '@/components/project-card';
import { ExperienceDetail } from '@/components/experience-detail';
import type { Experience, Project } from '@/lib/types';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { ProjectDetail } from '@/components/project-detail';

export default function Home() {
  const [selectedExperience, setSelectedExperience] = useState<Experience | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <div className="flex flex-col min-h-screen">
      <section className="relative w-full h-screen min-h-[700px] flex items-center justify-start text-left overflow-hidden">
        <Image
          src="https://picsum.photos/seed/joker/1920/1080"
          alt="Cinematic background"
          fill
          className="object-cover -z-10"
          data-ai-hint="dark cinematic"
          priority
        />
        <div className="absolute inset-0 bg-black/60 z-0" />
        <div className="container z-10 grid md:grid-cols-2 gap-8 items-center">
          <div className="max-w-2xl">
            <h1 className="font-headline text-5xl font-bold tracking-tighter sm:text-6xl md:text-7xl text-foreground">
              CRAFTING DIGITAL WORLDS
            </h1>
            <p className="mt-4 text-lg text-muted-foreground md:text-xl">
              Award-winning Data Scientist and AI specialist. I transform
              complex data into intuitive and engaging experiences that captivate
              and inspire.
            </p>
            <div className="mt-8">
              <Button asChild size="lg" className="bg-red-600 hover:bg-red-700 text-white">
                <Link href="/projects">VIEW MY WORK</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <div className="container py-12 md:py-24 space-y-16">
        <div>
            <h3 className="font-headline text-2xl font-bold tracking-tight mb-4 text-white">Projects</h3>
            <Carousel opts={{ align: 'start', loop: false }} className="w-full">
                <CarouselContent className="-ml-4">
                {projects.map((project) => (
                    <CarouselItem
                        key={project.id}
                        className="pl-4 basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/5"
                    >
                        <ProjectCard project={project} onCardClick={() => setSelectedProject(project)} />
                    </CarouselItem>
                ))}
                </CarouselContent>
                <CarouselPrevious className="absolute left-[-1.5rem] top-1/2 -translate-y-1/2 hidden md:flex" />
                <CarouselNext className="absolute right-[-1.5rem] top-1/2 -translate-y-1/2 hidden md:flex" />
            </Carousel>
        </div>


        <div>
          <h3 className="font-headline text-2xl font-bold tracking-tight mb-4 text-white">Experience</h3>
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
                  className="pl-4 basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/5"
                >
                  <ExperienceCard experience={experience} onCardClick={() => setSelectedExperience(experience)} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="absolute left-[-1.5rem] top-1/2 -translate-y-1/2 hidden md:flex" />
            <CarouselNext className="absolute right-[-1.5rem] top-1/2 -translate-y-1/2 hidden md:flex" />
          </Carousel>
        </div>
      </div>
      
      {selectedExperience && (
        <ExperienceDetail 
            experience={selectedExperience} 
            isOpen={!!selectedExperience}
            onOpenChange={(isOpen) => {
                if (!isOpen) {
                    setSelectedExperience(null);
                }
            }}
        />
      )}

      {selectedProject && (
        <ProjectDetail
          project={selectedProject}
          isOpen={!!selectedProject}
          onOpenChange={(isOpen) => {
            if (!isOpen) {
              setSelectedProject(null);
            }
          }}
        />
      )}
    </div>
  );
}
