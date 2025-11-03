'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Button } from '@/components/ui/button';
import { ExperienceCard } from '@/components/experience-card';
import { experiences }from '@/lib/data';
import { skills } from '@/lib/skills';
import { SkillCard } from '@/components/skill-card';
import { ArrowRight, Layers } from 'lucide-react';

export default function ExperiencePage() {
  const featuredExperiences = experiences.filter(exp => ['exp-hdfc', 'exp-tgbh', 'exp-hackrush'].includes(exp.id));

  return (
    <div className="flex flex-col min-h-screen">
      <section className="relative w-full h-[60vh] min-h-[500px] flex items-center justify-start text-left overflow-hidden">
        <Image
          src="https://picsum.photos/seed/journey/1920/1080"
          alt="My Professional Journey"
          fill
          className="object-cover -z-10"
          data-ai-hint="futuristic desk"
          priority
        />
        <div className="absolute inset-0 bg-black/60 z-0" />
        <div className="container z-10">
          <div className="max-w-2xl">
            <h1 className="font-headline text-5xl font-bold tracking-tighter sm:text-6xl md:text-7xl text-foreground">
              THE DATA SCIENTIST'S PATH
            </h1>
            <p className="mt-4 text-lg text-muted-foreground md:text-xl">
             Explore a timeline of my roles, projects, and collaborations that have shaped my expertise in data science and AI.
            </p>
            <div className="mt-8">
              <Button asChild size="lg">
                <Link href="/projects">VIEW MY WORK</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <div className="container py-12 md:py-24 space-y-16">
        <div>
          <h3 className="font-headline text-2xl font-bold tracking-tight mb-4 text-white">
            Featured Roles & Companies
          </h3>
          <Carousel
            opts={{
              align: 'start',
              loop: false,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              {featuredExperiences.map((experience) => (
                <CarouselItem
                  key={experience.id}
                  className="pl-4 basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/5"
                >
                  <ExperienceCard experience={experience} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="absolute left-[-1.5rem] top-1/2 -translate-y-1/2 hidden md:flex" />
            <CarouselNext className="absolute right-[-1.5rem] top-1/2 -translate-y-1/2 hidden md:flex" />
          </Carousel>
        </div>

        <div className="mt-16">
          <Link href="/skills" className="block group">
            <div className="relative p-8 rounded-lg overflow-hidden bg-card border hover:border-primary transition-all duration-300 transform hover:scale-[1.02] hover:shadow-2xl hover:shadow-primary/20">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <Layers className="w-16 h-16 text-primary" />
                <div className="text-center md:text-left">
                  <h3 className="font-headline text-2xl font-bold">
                    View My Full Tech Arsenal
                  </h3>
                  <p className="text-muted-foreground mt-2 max-w-lg">
                    Explore my complete skillset, from machine learning frameworks to cloud and DevOps tools.
                  </p>
                </div>
                <ArrowRight className="w-8 h-8 text-primary absolute top-4 right-4 transition-transform duration-300 group-hover:translate-x-1" />
              </div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
