'use client'
import { skills } from '@/lib/skills';
import { SkillCard } from '@/components/skill-card';
import Image from 'next/image';

export default function SkillsPage() {
    const categories = ['AI/ML', 'DevOps/Cloud', 'Data Viz', 'Languages', 'Tools'];

  return (
    <div className="relative min-h-[calc(100vh-4rem)] w-full overflow-hidden">
       <Image 
          src="https://picsum.photos/seed/circuit/1920/1080"
          alt="Circuit Background"
          fill
          className="object-cover object-center opacity-10 z-0"
          data-ai-hint="circuit board"
        />
      <div className="container relative z-10 py-12 md:py-24 space-y-12">
        <div className="text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl text-white">
            MY SKILLSMITHY & TECH ARSENAL
          </h1>
          <p className="mt-2 max-w-2xl mx-auto text-lg text-muted-foreground">
            A Curated Showcase of Tools & Expertise
          </p>
        </div>

        <div className="space-y-12">
          {categories.map(category => (
            <div key={category}>
                <h2 className="font-headline text-2xl font-bold tracking-tight mb-6 uppercase text-muted-foreground">{category}</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
                    {skills.filter(s => s.category === category).map((skill) => (
                        <SkillCard key={skill.name} skill={skill} />
                    ))}
                </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
