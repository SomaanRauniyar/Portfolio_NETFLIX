'use client'
import { skills } from '@/lib/skills';
import { SkillCard } from '@/components/skill-card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Image from 'next/image';

export default function SkillsPage() {
    const categories = ['AI/ML', 'DevOps/Cloud', 'Data Viz', 'Languages', 'Tools'];

    const getGridClass = (category: string) => {
      const count = skills.filter(s => s.category === category).length;
      if (count <= 3) return "max-w-md";
      if (count <= 5) return "max-w-lg";
      return "max-w-2xl";
    }

  return (
    <div className="relative min-h-[calc(100vh-4rem)] w-full overflow-hidden">
       <Image 
          src="/circuit-bg.svg"
          alt="Circuit Background"
          fill
          className="object-cover object-center opacity-10 z-0"
        />
      <div className="container relative z-10 py-12 md:py-24 space-y-8 flex flex-col items-center">
        <div className="text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl text-white">
            MY SKILLSMITHY & TECH ARSENAL
          </h1>
          <p className="mt-2 max-w-2xl mx-auto text-lg text-muted-foreground">
            Forging projects with cutting-edge technologies.
          </p>
        </div>

        <Tabs defaultValue="AI/ML" className="w-full flex flex-col items-center">
          <TabsList className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 mb-12 gap-2 bg-transparent">
              {categories.map(category => (
                  <TabsTrigger key={category} value={category} className="text-base data-[state=active]:bg-primary/20 data-[state=active]:text-primary data-[state=active]:border-primary border border-transparent rounded-full px-6 py-2 transition-all">{category}</TabsTrigger>
              ))}
          </TabsList>
          
          {categories.map(category => (
               <TabsContent key={category} value={category} className="w-full mt-0">
                  <div className={`mx-auto ${getGridClass(category)} hexagon-container`}>
                      {skills.filter(s => s.category === category).map((skill, index) => (
                          <SkillCard key={skill.name} skill={skill} style={{ animationDelay: `${index * 100}ms` }} />
                      ))}
                  </div>
              </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  );
}
