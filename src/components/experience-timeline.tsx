'use client';

import type { Experience } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Star } from 'lucide-react';

interface ExperienceTimelineProps {
  experiences: Experience[];
  onNodeClick: (experience: Experience) => void;
}

const colorMap = {
  blue: 'bg-primary border-primary',
  gold: 'bg-accent border-accent',
  green: 'bg-secondary border-secondary',
};

export const ExperienceTimeline = ({ experiences, onNodeClick }: ExperienceTimelineProps) => {
  const sortedExperiences = [...experiences].sort((a, b) => a.year - b.year || a.duration.localeCompare(b.duration));

  return (
    <div className="relative w-full max-w-4xl mx-auto py-8">
      {/* Central Line */}
      <div className="absolute left-1/2 top-0 h-full w-0.5 bg-border -translate-x-1/2"></div>

      {sortedExperiences.map((exp, index) => (
        <div
          key={exp.id}
          className={cn(
            'relative mb-12 flex items-center',
            index % 2 === 0 ? 'justify-start' : 'justify-end',
          )}
        >
          {/* Timeline Node */}
          <div
            className={cn(
              'absolute left-1/2 -translate-x-1/2 w-8 h-8 rounded-full border-4 flex items-center justify-center',
              colorMap[exp.color] || 'bg-primary border-primary'
            )}
          >
            <Star className="w-4 h-4 text-primary-foreground" />
          </div>

          {/* Timeline Card */}
          <div
            className={cn(
              'w-5/12 p-4 rounded-lg bg-card/60 backdrop-blur-sm border border-transparent shadow-lg cursor-pointer transition-all duration-300 hover:border-primary hover:scale-105 hover:shadow-primary/20',
              index % 2 === 0 ? 'text-left' : 'text-right'
            )}
            onClick={() => onNodeClick(exp)}
          >
            <p className="text-sm font-bold text-muted-foreground">{exp.duration}</p>
            <h3 className="text-lg font-headline font-bold text-white mb-1">{exp.title}</h3>
            <p className="text-sm text-white/80">{exp.keyMetric}</p>
          </div>
        </div>
      ))}
    </div>
  );
};
