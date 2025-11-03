import { skills } from '@/lib/skills';
import { SkillCard } from '@/components/skill-card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function SkillsPage() {
    const categories = ['AI/ML', 'DevOps/Cloud', 'Data Viz', 'Languages', 'Tools'];

  return (
    <div className="container py-12 md:py-24 space-y-8">
      <div className="text-left">
        <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl text-white">
          Tech Stack & Skills
        </h1>
        <p className="mt-2 max-w-2xl text-lg text-muted-foreground">
          A comprehensive overview of the technologies and methodologies I specialize in.
        </p>
      </div>

      <Tabs defaultValue="all" className="w-full">
        <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 md:grid-cols-6 mb-8">
            <TabsTrigger value="all">All</TabsTrigger>
            {categories.map(category => (
                <TabsTrigger key={category} value={category}>{category}</TabsTrigger>
            ))}
        </TabsList>
        
        <TabsContent value="all">
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {skills.map((skill) => (
                    <SkillCard key={skill.name} skill={skill} />
                ))}
            </div>
        </TabsContent>

        {categories.map(category => (
             <TabsContent key={category} value={category}>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                    {skills.filter(s => s.category === category).map((skill) => (
                        <SkillCard key={skill.name} skill={skill} />
                    ))}
                </div>
            </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
