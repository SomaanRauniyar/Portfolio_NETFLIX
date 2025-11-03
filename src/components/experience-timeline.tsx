'use client';

import { Star } from 'lucide-react';
import type { Experience } from '@/lib/types';
import { cn } from '@/lib/utils';

interface ExperienceTimelineProps {
  experiences: Experience[];
  onNodeClick: (experience: Experience) => void;
}

const colorMap = {
  blue: 'text-blue-400 border-blue-400',
  gold: 'text-yellow-400 border-yellow-400',
  green: 'text-green-400 border-green-400',
};


export const ExperienceTimeline = ({ experiences, onNodeClick }: ExperienceTimelineProps) => {
  // Sort experiences to ensure they are in chronological order for layout
  const sortedExperiences = [...experiences].sort((a, b) => a.year - b.year || a.duration.localeCompare(b.duration));

  return (
    <div className="relative w-full">
      <div className="flex items-center w-full" style={{minWidth: `${sortedExperiences.length * 250}px`}}>
        <div className="w-full h-2 bg-red-600 rounded-full relative flex items-center justify-between">
          {sortedExperiences.map((exp) => {
             const year = exp.duration.match(/\d{4}/)?.[0] || exp.year;
             return (
              <div key={exp.id} className="relative flex-1 flex justify-center items-center">
                  <div className="absolute text-center">
                    <Star className="w-8 h-8 text-white fill-current mx-auto"/>
                    <span className="text-white font-bold text-sm mt-1">{year}</span>
                  </div>
              </div>
             )
          })}
        </div>
      </div>
      
      <div className="flex items-start justify-start mt-8" style={{minWidth: `${sortedExperiences.length * 250}px`}}>
         {sortedExperiences.map((exp, index) => (
            <div key={exp.id} className="flex-1 flex justify-center" style={{transform: `translateY(${index % 2 === 0 ? '0' : '120px'})`}}>
              <div
                className="w-64 text-center cursor-pointer group"
                onClick={() => onNodeClick(exp)}
              >
                  <div className="relative">
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 w-0.5 h-16 bg-red-600"></div>
                  </div>
                  <div className="bg-card/50 backdrop-blur-sm p-3 rounded-lg border border-border group-hover:border-primary transition-all">
                      <h3 className="font-headline text-md font-bold text-white">{exp.title}</h3>
                      <p className="text-xs text-muted-foreground">{exp.duration}</p>
                  </div>
              </div>
            </div>
         ))}
      </div>
    </div>
  );
};
