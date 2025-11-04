import * as React from "react"

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { ProjectCard } from "@/components/project-card"
import type { Project } from "@/lib/types"

interface ProjectCarouselProps {
    projects: Project[];
    title?: string;
    onCardClick?: (project: Project) => void;
}

export function ProjectCarousel({ projects, title, onCardClick }: ProjectCarouselProps) {
  return (
    <div className="relative">
      {title && <h3 className="font-headline text-2xl font-bold tracking-tight mb-4 text-white">{title}</h3>}
      <Carousel
        opts={{
          align: "start",
          loop: false,
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-4">
          {projects.map((project, index) => (
            <CarouselItem key={index} className="pl-4 basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/5 project-card-container">
                <ProjectCard project={project} onCardClick={onCardClick ? () => onCardClick(project) : undefined} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="absolute left-[-1.5rem] top-1/2 -translate-y-1/2 hidden md:flex" />
        <CarouselNext className="absolute right-[-1.5rem] top-1/2 -translate-y-1/2 hidden md:flex" />
      </Carousel>
    </div>
  )
}
