'use client';

import { useState } from 'react';
import { projects } from '@/lib/data';
import { ProjectCarousel } from '@/components/project-carousel';
import { Github, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { ProjectDetail } from '@/components/project-detail';
import type { Project } from '@/lib/types';

export default function ProjectsPage() {
  const deployedProjects = projects.filter(p => p.liveUrl && p.liveUrl !== '#');
  const hackathonProjects = projects.filter(p => p.tags.includes('Hackathon'));
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <div className="container py-12 md:py-24 space-y-16">
      <div className="text-left mb-4">
        <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl text-white">
          My Projects
        </h1>
        <p className="mt-2 max-w-2xl text-lg text-muted-foreground">
          A collection of my work, from hackathon prototypes to full-fledged applications. Hover over any card for more details.
        </p>
      </div>

      <ProjectCarousel projects={deployedProjects} title="Deployed & Core Competency" onCardClick={setSelectedProject} />
      <ProjectCarousel projects={hackathonProjects} title="Hackathons & Innovations" onCardClick={setSelectedProject} />


      <div className="mt-16">
        <Link href="https://github.com/SomaanRauniyar" target="_blank" rel="noopener noreferrer" className="block group">
            <div className="relative p-8 rounded-lg overflow-hidden bg-card border hover:border-primary transition-all duration-300 transform hover:scale-[1.02] hover:shadow-2xl hover:shadow-primary/20">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <Github className="w-16 h-16 text-primary" />
                <div className="text-center md:text-left">
                  <h3 className="font-headline text-2xl font-bold">
                    Explore My Full GitHub Archive
                  </h3>
                  <p className="text-muted-foreground mt-2 max-w-lg">
                    Dive into my complete GitHub repository to see all my projects, contributions, and coding activity.
                  </p>
                </div>
                <ArrowRight className="w-8 h-8 text-primary absolute top-4 right-4 transition-transform duration-300 group-hover:translate-x-1" />
              </div>
            </div>
          </Link>
      </div>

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
