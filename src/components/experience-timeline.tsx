'use client';

import { Star } from 'lucide-react';
import type { Experience } from '@/lib/types';
import { cn } from '@/lib/utils';
import { useState } from 'react';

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
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  
  // Sort experiences to ensure they are in chronological order for layout
  const sortedExperiences = [...experiences].sort((a, b) => a.year - b.year || a.duration.localeCompare(b.duration));

  return (
    <div className="relative w-full">
      <div className="flex items-center w-full">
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
      
      <div className="flex items-start justify-start mt-8 w-full">
         {sortedExperiences.map((exp, index) => (
            <div 
              key={exp.id} 
              className="flex-1 flex justify-center px-2" 
              style={{transform: `translateY(${index % 2 === 0 ? '0' : '120px'})`}}
              onMouseEnter={() => setHoveredId(exp.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div
                className="w-full max-w-[200px] text-center cursor-pointer group relative"
                onClick={() => onNodeClick(exp)}
              >
                  <div className="relative">
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 w-0.5 h-16 bg-red-600"></div>
                  </div>
                  <div className="bg-card/50 backdrop-blur-sm p-3 rounded-lg border border-border group-hover:border-primary transition-all">
                      <h3 className="font-headline text-md font-bold text-white">{exp.title}</h3>
                      <p className="text-xs text-muted-foreground">{exp.duration}</p>
                  </div>

                  {/* Cat Paw Animation */}
                  <div
                    className={cn(
                      "absolute bottom-full left-0 mb-2 transition-all duration-300 ease-out",
                      "opacity-0 -translate-x-full",
                      {"opacity-100 translate-x-0": hoveredId === exp.id && index % 2 !== 0}, // Paw from left for lower items
                      {"opacity-100 -translate-x-full": hoveredId !== exp.id && index % 2 !== 0},
                    )}
                    style={{ right: '100%', top: 'auto', bottom: '100%' }}
                  >
                    <div className="w-12 h-12 text-white/80" dangerouslySetInnerHTML={{ __html: `
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor">
                        <path d="M74.2,82.4c-4.4-1.5-7.8-5.2-9-9.5c-0.8-2.9-0.6-6,0.5-8.8c2.1-5.3,1.2-11.5-2.5-16c-5.5-6.7-14-9.8-22.5-8.8 c-8.5,1-16.2,5.5-20.9,12.3c-4.7,6.8-6,15.1-3.9,22.4c1.1,3.8,3.2,7.3,6.2,10c5.3,4.7,12.3,7.2,19.5,6.7c7.2-0.5,14-3.8,18.8-8.8 C65.5,95.3,70,89.5,74.2,82.4z M52.6,31.7c3.4,0,6.2-2.8,6.2-6.2s-2.8-6.2-6.2-6.2s-6.2,2.8-6.2,6.2S49.2,31.7,52.6,31.7z M32.2,40.3 c3.4,0,6.2-2.8,6.2-6.2s-2.8-6.2-6.2-6.2s-6.2,2.8-6.2,6.2S28.8,40.3,32.2,40.3z M73,40.3c3.4,0,6.2-2.8,6.2-6.2s-2.8-6.2-6.2-6.2 s-6.2,2.8-6.2,6.2S69.6,40.3,73,40.3z M52.6,53.4c-3.4,0-6.2,2.8-6.2,6.2s2.8,6.2,6.2,6.2s6.2-2.8,6.2-6.2S56,53.4,52.6,53.4z"></path>
                      </svg>
                    `}}/>
                  </div>
              </div>
            </div>
         ))}
      </div>
    </div>
  );
};
