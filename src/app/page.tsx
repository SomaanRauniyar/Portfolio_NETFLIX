import Link from 'next/link';
import Image from 'next/image';

import { Button } from '@/components/ui/button';
import ThreeBackground from '@/components/three-background';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <div className="absolute inset-0 z-0">
        <ThreeBackground />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-transparent" />
      </div>
      <section className="relative w-full h-screen min-h-[700px] flex items-center justify-start text-left overflow-hidden">
        <div className="container z-10 grid md:grid-cols-2 gap-8 items-center">
          <div className="max-w-2xl">
            <h1 className="font-headline text-5xl font-bold tracking-tighter sm:text-6xl md:text-7xl text-foreground">
              Somaan Rauniyar: <br />
              <span className="text-primary">Data | AI | Innovation</span>
            </h1>
            <h2 className="mt-4 text-lg text-muted-foreground md:text-xl">
              Bridging business analytics with advanced machine learning to
              build and deploy scalable, real-world AI solutions.
            </h2>
            <div className="mt-8">
              <Button asChild size="lg">
                <Link href="/projects">Start Binging My Work</Link>
              </Button>
            </div>
          </div>
          <div className="relative w-full max-w-sm mx-auto md:max-w-md lg:max-w-lg justify-self-center">
             <div className="aspect-square rounded-full overflow-hidden border-4 border-primary/50 shadow-2xl shadow-primary/20">
                <Image
                  src="https://picsum.photos/seed/somaan/600/600"
                  alt="Somaan Rauniyar"
                  width={600}
                  height={600}
                  className="object-cover"
                  data-ai-hint="professional headshot"
                  priority
                />
             </div>
          </div>
        </div>
      </section>
    </div>
  );
}
