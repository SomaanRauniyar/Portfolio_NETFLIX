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
import { ArrowRight } from 'lucide-react';

export default function ExperiencePage() {
  const featuredExperiences = experiences.filter(exp => ['exp-hdfc', 'exp-tgbh', 'exp-hackrush'].includes(exp.id));
  const featuredSkills = skills.slice(0, 6);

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
              MY PROFESSIONAL JOURNEY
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
                  className="pl-4 basis-full sm:basis-1/2 md:basis-1/3 lg:basis-1/4"
                >
                  <ExperienceCard experience={experience} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="absolute left-[-1.5rem] top-1/2 -translate-y-1/2 hidden md:flex" />
            <CarouselNext className="absolute right-[-1.5rem] top-1/2 -translate-y-1/2 hidden md:flex" />
          </Carousel>
        </div>

        <div>
           <div className="flex justify-between items-center mb-4">
            <h3 className="font-headline text-2xl font-bold tracking-tight text-white">
                Skill Unlocks & Tech Stacks
            </h3>
            <Button variant="link" asChild>
                <Link href="/skills">View All <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
           </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {featuredSkills.map((skill) => (
                <SkillCard key={skill.name} skill={skill} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
