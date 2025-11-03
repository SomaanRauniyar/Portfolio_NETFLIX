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
          <ExperienceTimeline3D experiences={experiences} onNodeClick={() => {}} />
        </div>
      </div>
    </div>
  );
}
